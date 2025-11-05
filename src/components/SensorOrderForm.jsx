import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import { motion } from "framer-motion";

export default function SensorOrderForm({ darkMode, language }) {
  const t = {
    en: {
      title: "SRV Sensor Configurator",
      copy: "Copy Code",
      fields: {
        viscosity: "Viscosity Range",
        calibration: "Calibration",
        electronics: "Electronics",
        communication: "Communication",
        temperature: "Temperature",
        pressure: "Pressure",
        connection: "Process Connection",
        select: "Select",
      },
      copied: "✅ Code copied to clipboard!",
    },
    es: {
      title: "Configurador de Sensor SRV",
      copy: "Copiar Código",
      fields: {
        viscosity: "Rango de Viscosidad",
        calibration: "Calibración",
        electronics: "Electrónica",
        communication: "Comunicación",
        temperature: "Temperatura",
        pressure: "Presión",
        connection: "Conexión de Proceso",
        select: "Seleccionar",
      },
      copied: "✅ Código copiado al portapapeles!",
    },
  }[language || "en"];

  const [form, setForm] = useState({
    viscosity: "",
    calibration: "",
    electronics: "",
    communication: [],
    temperature: "",
    pressure: "",
    connection: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setForm((prev) => {
        const updated = checked
          ? [...prev.communication, value]
          : prev.communication.filter((v) => v !== value);
        return { ...prev, communication: updated };
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const code = `SRV-${form.viscosity || "?"}-${form.calibration || "?"}-${form.electronics || "?"}-${form.communication.join(",") || "?"}-${form.temperature || "?"}-${form.pressure || "?"}-${form.connection || "?"}`;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      alert(t.copied);
    } catch {
      alert(t.copied);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Card
        className="shadow-lg border-0 rounded-4 p-4"
        style={{
          maxWidth: "520px",
          margin: "auto",
          background: darkMode ? "linear-gradient(145deg, #001A33, #002347)" : "#ffffff",
          color: darkMode ? "#FFFFFF" : "#000000",
          transition: "background 0.5s ease, color 0.5s ease",
        }}
      >
        <h2
          className="text-center fw-bold mb-4"
          style={{
            color: darkMode ? "#FFFFFF" : "rgb(0, 112, 192)",
            letterSpacing: "0.5px",
            transition: "color 0.3s ease",
          }}
        >
          {t.title}
        </h2>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">{t.fields.viscosity}</Form.Label>
            <Form.Select
              name="viscosity"
              onChange={handleChange}
              style={{
                backgroundColor: darkMode ? "#001A33" : "#ffffff",
                color: darkMode ? "#ffffff" : "#000000",
                border: darkMode ? "1px solid #004080" : "1px solid #ccc",
                transition: "all 0.3s ease",
              }}
            >
              <option value="">{t.fields.select}</option>
              <option value="V1">V1 — 3–3000 cP</option>
              <option value="V2">V2 — 3–50,000 cP</option>
              <option value="V3">V3 — 0.5–3000 cP</option>
              <option value="V4">V4 — Custom</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">{t.fields.calibration}</Form.Label>
            <Form.Select
              name="calibration"
              onChange={handleChange}
              style={{
                backgroundColor: darkMode ? "#001A33" : "#ffffff",
                color: darkMode ? "#ffffff" : "#000000",
                border: darkMode ? "1px solid #004080" : "1px solid #ccc",
                transition: "all 0.3s ease",
              }}
            >
              <option value="">{t.fields.select}</option>
              <option value="STD">STD — Standard calibration</option>
              <option value="CUS">CUS — Customer specific</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">{t.fields.electronics}</Form.Label>
            <Form.Select
              name="electronics"
              onChange={handleChange}
              style={{
                backgroundColor: darkMode ? "#001A33" : "#ffffff",
                color: darkMode ? "#ffffff" : "#000000",
                border: darkMode ? "1px solid #004080" : "1px solid #ccc",
                transition: "all 0.3s ease",
              }}
            >
              <option value="">{t.fields.select}</option>
              <option value="E1">E1 — SME-TRD / SME-TR (with display)</option>
              <option value="E2">E2 — Transmitter housing with solid cover</option>
              <option value="E3">E3 — SME-DRM DIN-rail mount</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">{t.fields.communication}</Form.Label>
            <div className="d-flex flex-wrap gap-3">
              <Form.Check label="C1 — 4-20 mA" value="C1" name="communication" onChange={handleChange} />
              <Form.Check label="C2 — Modbus RTU (RS-485)" value="C2" name="communication" onChange={handleChange} />
              <Form.Check label="C3 — USB 2.0" value="C3" name="communication" onChange={handleChange} />
              <Form.Check label="C4 — Ethernet" value="C4" name="communication" onChange={handleChange} />
              <Form.Check label="C5 — Bluetooth LE 4.0 (E1)" value="C5" name="communication" onChange={handleChange} />
              <Form.Check label="C6 — Modbus TCP" value="C6" name="communication" onChange={handleChange} />
              <Form.Check label="C7 — Ethernet / IP" value="C7" name="communication" onChange={handleChange} />
              <Form.Check label="C8 — HART" value="C8" name="communication" onChange={handleChange} />
              <Form.Check label="C9 — Profinet" value="C9" name="communication" onChange={handleChange} />
            </div>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">{t.fields.temperature}</Form.Label>
            <Form.Select
              name="temperature"
              onChange={handleChange}
              style={{
                backgroundColor: darkMode ? "#001A33" : "#ffffff",
                color: darkMode ? "#ffffff" : "#000000",
                border: darkMode ? "1px solid #004080" : "1px solid #ccc",
                transition: "all 0.3s ease",
              }}
            >
              <option value="">{t.fields.select}</option>
              <option value="T1">T1 — 125 °C (250 °F)</option>
              <option value="T2">T2 — 150 °C (300 °F)</option>
              <option value="T3">T3 — 200 °C (400 °F)</option>
              <option value="T4">T4 — Max. operating temp (custom)</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">{t.fields.pressure}</Form.Label>
            <Form.Select
              name="pressure"
              onChange={handleChange}
              style={{
                backgroundColor: darkMode ? "#001A33" : "#ffffff",
                color: darkMode ? "#ffffff" : "#000000",
                border: darkMode ? "1px solid #004080" : "1px solid #ccc",
                transition: "all 0.3s ease",
              }}
            >
              <option value="">{t.fields.select}</option>
              <option value="P1">P1 — 15 bar (200 psi)</option>
              <option value="P2">P2 — 70 bar (1000 psi)</option>
              <option value="P3">P3 — 200 bar (3000 psi)</option>
              <option value="P4">P4 — 350 bar (5000 psi)</option>
              <option value="P5">P5 — 500 bar (7500 psi)</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-bold">{t.fields.connection}</Form.Label>
            <Form.Select
              name="connection"
              onChange={handleChange}
              style={{
                backgroundColor: darkMode ? "#001A33" : "#ffffff",
                color: darkMode ? "#ffffff" : "#000000",
                border: darkMode ? "1px solid #004080" : "1px solid #ccc",
                transition: "all 0.3s ease",
              }}
            >
              <option value="">{t.fields.select}</option>
              <option value="X1">X1 — Threaded (3/4" NPT or G1/2")</option>
              <option value="X2">X2 — Flange (DN/PN; hygienic available)</option>
              <option value="X3">X3 — Tri-clamp (hygienic)</option>
              <option value="X4">X4 — Hygienic (specify)</option>
              <option value="X5">X5 — FPC / long insertion (specify length)</option>
            </Form.Select>
          </Form.Group>
        </Form>

        <div
          className="text-center p-3 rounded-3"
          style={{
            backgroundColor: darkMode ? "#002347" : "#f8f9fa",
            transition: "background-color 0.4s ease",
          }}
        >
          <p
            className="fw-semibold mb-2"
            style={{
              color: darkMode ? "#FFFFFF" : "rgb(0, 112, 192)",
              transition: "color 0.3s ease",
            }}
          >
            {code}
          </p>
          <Button
            onClick={copyCode}
            className="px-4 fw-semibold"
            style={{
              backgroundColor: darkMode ? "#004080" : "rgb(0, 112, 192)",
              border: "none",
              transition: "background-color 0.3s ease, transform 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = darkMode ? "#005B99" : "#005B99";
              e.target.style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = darkMode ? "#004080" : "rgb(0, 112, 192)";
              e.target.style.transform = "scale(1)";
            }}
          >
            {t.copy}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}