import Presentation from '../models/Presentation.js';
import User from '../models/User.js';

// Get all presentations for a user
export const getAllPresentations = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    const presentations = await Presentation.find({
      $or: [
        { owner: userId },
        { 'collaborators.user': userId },
        { isPublic: true }
      ]
    })
    .populate('owner', 'name email')
    .populate('collaborators.user', 'name email')
    .sort({ updatedAt: -1 });

    res.json({
      success: true,
      presentations
    });
  } catch (error) {
    console.error('Get presentations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch presentations',
      error: error.message
    });
  }
};

// Get presentation by ID
export const getPresentation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const presentation = await Presentation.findOne({
      _id: id,
      $or: [
        { owner: userId },
        { 'collaborators.user': userId },
        { isPublic: true }
      ]
    })
    .populate('owner', 'name email')
    .populate('collaborators.user', 'name email');

    if (!presentation) {
      return res.status(404).json({
        success: false,
        message: 'Presentation not found'
      });
    }

    res.json({
      success: true,
      presentation
    });
  } catch (error) {
    console.error('Get presentation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch presentation',
      error: error.message
    });
  }
};

// Create new presentation
export const createPresentation = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { title, slides, theme, slideSize } = req.body;

    const defaultSlide = {
      id: 1,
      title: 'Slide 1',
      content: 'Click to add content',
      background: '#ffffff',
      textColor: '#000000',
      layout: 'title-content',
      elements: [],
      animations: [],
      transition: { type: 'none', duration: 0 },
      timing: { advance: 'click', duration: null }
    };

    const newPresentation = new Presentation({
      title: title || 'Untitled Presentation',
      slides: slides || [defaultSlide],
      theme: theme || {
        name: 'Office',
        colors: ['#FFFFFF', '#1F4E79', '#0F2027'],
        fonts: { heading: 'Calibri Light', body: 'Calibri' }
      },
      slideSize: slideSize || { width: 1920, height: 1080 },
      owner: userId
    });

    const savedPresentation = await newPresentation.save();

    // Add to user's presentations
    await User.findByIdAndUpdate(userId, {
      $push: { presentations: savedPresentation._id }
    });

    res.status(201).json({
      success: true,
      presentation: savedPresentation
    });
  } catch (error) {
    console.error('Create presentation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create presentation',
      error: error.message
    });
  }
};

// Update presentation
export const updatePresentation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const { title, slides, theme, slideSize } = req.body;

    const presentation = await Presentation.findOne({
      _id: id,
      $or: [
        { owner: userId },
        { 'collaborators.user': userId, 'collaborators.permission': { $in: ['edit', 'admin'] } }
      ]
    });

    if (!presentation) {
      return res.status(404).json({
        success: false,
        message: 'Presentation not found or no edit permission'
      });
    }

    const updatedPresentation = await Presentation.findByIdAndUpdate(
      id,
      {
        ...(title && { title }),
        ...(slides && { slides }),
        ...(theme && { theme }),
        ...(slideSize && { slideSize }),
        $inc: { version: 1 }
      },
      { new: true }
    );

    res.json({
      success: true,
      presentation: updatedPresentation
    });
  } catch (error) {
    console.error('Update presentation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update presentation',
      error: error.message
    });
  }
};

// Delete presentation
export const deletePresentation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const presentation = await Presentation.findOne({
      _id: id,
      owner: userId
    });

    if (!presentation) {
      return res.status(404).json({
        success: false,
        message: 'Presentation not found or no delete permission'
      });
    }

    await Presentation.findByIdAndDelete(id);

    // Remove from user's presentations
    await User.findByIdAndUpdate(userId, {
      $pull: { presentations: id }
    });

    res.json({
      success: true,
      message: 'Presentation deleted successfully'
    });
  } catch (error) {
    console.error('Delete presentation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete presentation',
      error: error.message
    });
  }
};

// Duplicate presentation
export const duplicatePresentation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const originalPresentation = await Presentation.findOne({
      _id: id,
      $or: [
        { owner: userId },
        { 'collaborators.user': userId },
        { isPublic: true }
      ]
    });

    if (!originalPresentation) {
      return res.status(404).json({
        success: false,
        message: 'Presentation not found'
      });
    }

    const duplicatedPresentation = new Presentation({
      title: `${originalPresentation.title} (Copy)`,
      slides: originalPresentation.slides,
      theme: originalPresentation.theme,
      slideSize: originalPresentation.slideSize,
      owner: userId
    });

    const savedPresentation = await duplicatedPresentation.save();

    // Add to user's presentations
    await User.findByIdAndUpdate(userId, {
      $push: { presentations: savedPresentation._id }
    });

    res.status(201).json({
      success: true,
      presentation: savedPresentation
    });
  } catch (error) {
    console.error('Duplicate presentation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to duplicate presentation',
      error: error.message
    });
  }
};

// Apply formatting to presentation elements
export const applyFormatting = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const { slideIndex, elementId, formatting } = req.body;

    const presentation = await Presentation.findOne({
      _id: id,
      $or: [
        { owner: userId },
        { 'collaborators.user': userId, 'collaborators.permission': { $in: ['edit', 'admin'] } }
      ]
    });

    if (!presentation) {
      return res.status(404).json({
        success: false,
        message: 'Presentation not found or no edit permission'
      });
    }

    if (presentation.slides[slideIndex]) {
      const elementIndex = presentation.slides[slideIndex].elements.findIndex(el => el.id === elementId);
      if (elementIndex !== -1) {
        presentation.slides[slideIndex].elements[elementIndex] = {
          ...presentation.slides[slideIndex].elements[elementIndex],
          ...formatting
        };
        presentation.version += 1;
        await presentation.save();
      }
    }

    res.json({
      success: true,
      presentation
    });
  } catch (error) {
    console.error('Apply formatting error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to apply formatting',
      error: error.message
    });
  }
};

// Add collaborator
export const addCollaborator = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const { email, permission = 'view' } = req.body;

    const presentation = await Presentation.findOne({
      _id: id,
      owner: userId
    });

    if (!presentation) {
      return res.status(404).json({
        success: false,
        message: 'Presentation not found or no admin permission'
      });
    }

    const collaboratorUser = await User.findOne({ email });
    if (!collaboratorUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already a collaborator
    const existingCollaborator = presentation.collaborators.find(
      c => c.user.toString() === collaboratorUser._id.toString()
    );

    if (existingCollaborator) {
      existingCollaborator.permission = permission;
    } else {
      presentation.collaborators.push({
        user: collaboratorUser._id,
        permission
      });
    }

    await presentation.save();

    res.json({
      success: true,
      message: 'Collaborator added successfully',
      presentation
    });
  } catch (error) {
    console.error('Add collaborator error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add collaborator',
      error: error.message
    });
  }
};