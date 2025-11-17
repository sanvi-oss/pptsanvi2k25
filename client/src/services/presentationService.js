const API_BASE_URL = 'http://localhost:3001/api';

class PresentationService {
  getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  async getAllPresentations() {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations`, {
        headers: this.getAuthHeaders()
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch presentations:', error);
      throw error;
    }
  }

  async getPresentation(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations/${id}`, {
        headers: this.getAuthHeaders()
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch presentation:', error);
      throw error;
    }
  }

  async createPresentation(presentationData) {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(presentationData),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to create presentation:', error);
      throw error;
    }
  }

  async updatePresentation(id, presentationData) {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations/${id}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(presentationData),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to update presentation:', error);
      throw error;
    }
  }

  async deletePresentation(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations/${id}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders()
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to delete presentation:', error);
      throw error;
    }
  }

  async duplicatePresentation(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations/${id}/duplicate`, {
        method: 'POST',
        headers: this.getAuthHeaders()
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to duplicate presentation:', error);
      throw error;
    }
  }

  async applyFormatting(id, slideIndex, elementId, formatting) {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations/${id}/format`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ slideIndex, elementId, formatting })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to apply formatting:', error);
      throw error;
    }
  }

  async addCollaborator(id, email, permission = 'view') {
    try {
      const response = await fetch(`${API_BASE_URL}/presentations/${id}/collaborators`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ email, permission })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to add collaborator:', error);
      throw error;
    }
  }
}

export default new PresentationService();