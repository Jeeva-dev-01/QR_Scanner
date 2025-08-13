import React, { useState } from "react";
import Scannerstyle from "./scanner.module.scss";
import Nancy from "./../assests/Nancy.jpeg";

const Scanner = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [size, setSize] = useState("");

  const handleGenerate = () => {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(
        value
      )}`;

      setImg(url);
    } catch (error) {
      console.log("An error in generating QR", error);
    } finally {
      setLoading(false);
    }
  };

  const handleQrsize = async () => {
    const res = await fetch(img);
    if (!res.ok) {
      console.log("failed to fetch");
      return;
    }
    const data = await res.blob();
    const url = URL.createObjectURL(data);
    console.log(url);

    const a = document.createElement("a");
    a.href = "URL";
    a.download = "QRcode.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a); // remove it from DOM (cleanup)
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValue("");
    setSize("");
  };
  return (
    <div>
      <section className={Scannerstyle.scannersection}>
        <div className={Scannerstyle.container}>
          <form className={Scannerstyle.form} onSubmit={handleSubmit}>
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
              QR GENERATOR
            </h1>
            {loading && (
              <p style={{ textAlign: "center" }}>Loading...Please wait</p>
            )}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <img src={img} alt="" />
            </div>
            <div className={Scannerstyle.formgroup}>
              <label>Data for QR Code:</label>
              <input
                type="text"
                className={Scannerstyle.formfield}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
            <div className={Scannerstyle.formgroup}>
              <label>Image size:</label>
              <input
                type="text"
                className={Scannerstyle.formfield}
                value={size}
                onChange={(e) => setSize(e.target.value)}
              />
            </div>
            {
              <div className={Scannerstyle.formgroup}>
                <button
                  style={{
                    backgroundColor: "deepskyblue",
                    color: "white",
                  }}
                  className={Scannerstyle.generatebtn}
                  onClick={handleGenerate}
                >
                  Generate QR Code
                </button>
                <button
                  style={{
                    backgroundColor: "#4CBB17",
                    color: "white",
                  }}
                  className={Scannerstyle.downloadbtn}
                  onClick={handleQrsize}
                >
                  Download QR Code
                </button>
              </div>
            }
          </form>
        </div>
      </section>
    </div>
  );
};

export default Scanner;
