require("dotenv").config();
const { supabase } = require("./src/config/db");
const app = require("./app");

const PORT = process.env.PORT || 5500;

app.get("/api/test-connection", async (req, res) => {
  try {
    
    const { data, error } = await supabase.rpc('pg_tables');
    
    if (error) {
      return res.json({ 
        connected: true, 
        message: "Conexión exitosa pero no se pudieron listar tablas",
        supabaseUrl: process.env.SUPABASE_URL 
      });
    }
    
    res.json({ connected: true, message: "Conexión exitosa", tables: data });
  } catch (error) {
    res.status(500).json({ connected: false, error: error.message });
  }
});

// Ruta de prueba para conexión a tabla Usuarios
app.get("/api/test-db", async (req, res) => {
  try {
    const { data, error } = await supabase.from("Usuarios").select("*").limit(1);
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
