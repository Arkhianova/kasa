// src/api/api.js 
const Api = {
  async getLogements() {
      const res = await fetch("/kasa/json_data/logements.json");
      if (!res.ok) throw new Error("Impossible de charger les logements");
      return await res.json();
  },

  async getLogementById(id) {
      const logements = await this.getLogements(); 
      const found = logements.find(item => item.id === id);
      if (!found) throw new Error("Annonce introuvable");
      return found;
  }
};

export default Api;
