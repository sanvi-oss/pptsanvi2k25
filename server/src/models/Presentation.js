import mongoose from 'mongoose';

const slideSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    default: 'Untitled Slide'
  },
  content: {
    type: String,
    default: 'Click to add content'
  },
  background: {
    type: String,
    default: '#ffffff'
  },
  textColor: {
    type: String,
    default: '#000000'
  },
  layout: {
    type: String,
    default: 'blank'
  },
  elements: [{
    id: Number,
    type: String,
    x: Number,
    y: Number,
    width: Number,
    height: Number,
    text: String,
    fontSize: Number,
    fontFamily: String,
    color: String,
    backgroundColor: String,
    textAlign: String,
    bold: Boolean,
    italic: Boolean,
    underline: Boolean,
    src: String,
    alt: String,
    shapeType: String,
    fill: String,
    stroke: String,
    strokeWidth: Number
  }],
  animations: [{
    id: Number,
    elementId: Number,
    type: String,
    duration: Number,
    delay: Number,
    trigger: String
  }],
  transition: {
    type: {
      type: String,
      default: 'none'
    },
    duration: {
      type: Number,
      default: 0
    }
  },
  timing: {
    advance: {
      type: String,
      default: 'click'
    },
    duration: Number
  }
});

const presentationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    default: 'Untitled Presentation'
  },
  slides: [slideSchema],
  theme: {
    name: {
      type: String,
      default: 'Office'
    },
    colors: [{
      type: String
    }],
    fonts: {
      heading: {
        type: String,
        default: 'Calibri Light'
      },
      body: {
        type: String,
        default: 'Calibri'
      }
    }
  },
  slideSize: {
    width: {
      type: Number,
      default: 1920
    },
    height: {
      type: Number,
      default: 1080
    }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  collaborators: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    permission: {
      type: String,
      enum: ['view', 'edit', 'admin'],
      default: 'view'
    }
  }],
  isPublic: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String
  }],
  version: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

// Index for better performance
presentationSchema.index({ owner: 1, updatedAt: -1 });
presentationSchema.index({ title: 'text' });

export default mongoose.model('Presentation', presentationSchema);