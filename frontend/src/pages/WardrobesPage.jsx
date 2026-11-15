import React, { useRef } from "react";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import styles from "../styles/WardrobesPage.module.css";
import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useNavigate } from "react-router-dom";

function WardrobesPage() {
  const backendAppUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  const toast = useRef(null);

  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch(`${backendAppUrl}/wardrobes`)
      .then((res) => res.json())
      .then((data) => {
        console.log("wardrobes", data);
        setProducts(data);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  const [manufacturers, setManufacturers] = useState([]);
  useEffect(() => {
    fetch(`${backendAppUrl}/manufacturers`)
      .then((res) => res.json())
      .then((data) => setManufacturers(data));
  }, []);

  const handleGoTo3d = (rowData) => {
    console.log("Navigating to 3D view for:", rowData);
    // Navigate to /3d, optionally pass wardrobe ID
    navigate(`/wardrobes/${rowData.id}/3d`);
  };

  const handleEdit = (rowData) => {
    navigate(`/wardrobes/${rowData.id}/edit`);
  };

  const accept = (rowData) => {
    handleDelete(rowData);
  };

  const reject = () => {
    // toast.current.show({
    //   severity: "info",
    //   summary: "Cancelled",
    //   detail: "Wardrobe deletion cancelled.",
    //   life: 3000,
    // });
  };

  const confirm = (rowData) => {
    confirmDialog({
      message: `Are you sure you want to delete wardrobe "${rowData.production_code}"?`,
      header: "Delete Confirmation",
      icon: "pi pi-info-circle",
      acceptClassName: "p-button-danger",
      accept: () => accept(rowData),
      reject,
    });
  };

  const handleDelete = async (rowData) => {
    try {
      const response = await fetch(`${backendAppUrl}/wardrobes/${rowData.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete wardrobe.");
      }

      setProducts((prev) => prev.filter((item) => item.id !== rowData.id));

      toast.current.show({
        severity: "success",
        summary: "Deleted",
        detail: `Wardrobe "${rowData.production_code}" deleted successfully.`,
        life: 3000,
      });
    } catch (error) {
      console.error("Deletion error:", error);

      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to delete wardrobe.",
        life: 3000,
      });
    }
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <div className="flex gap-2">
        <button
          className="p-button p-button-sm p-button-success"
          onClick={() => handleGoTo3d(rowData)}
        >
          Go to 3D
        </button>
        <button
          className="p-button p-button-sm p-button-info"
          onClick={() => handleEdit(rowData)}
        >
          Edit
        </button>
        <div className="card flex flex-wrap gap-2 justify-content-center">
          <button
            className="p-button p-button-sm p-button-danger"
            onClick={() => confirm(rowData)}
          >
            Delete
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <Toast ref={toast} />
      <ConfirmDialog />
      <div className="card">
        <h3 className={styles.heading}>Wardrobes</h3>
        <DataTable value={products} tableStyle={{ minWidth: "50rem" }}>
          <Column field="id" header="ID" hidden />
          <Column field="production_code" header="Production Code" />
          <Column field="technician_name" header="Technician" />
          <Column field="client_name" header="Client Name" />
          <Column field="client_email" header="Client Email" />
          <Column field="client_phone" header="Client Phone" />
          <Column field="client_address" header="Client Address" />
          <Column
            header="Manufacturer"
            body={(rowData) => {
              const manufacturer = manufacturers.find(
                (m) => m.id === rowData.manufacturer_id,
              );
              return manufacturer ? manufacturer.name : "Unknown";
            }}
          />
          <Column
            header="Actions"
            body={actionBodyTemplate}
            style={{ minWidth: "10rem" }}
          />
        </DataTable>
      </div>
    </>
  );
}

export default WardrobesPage;
