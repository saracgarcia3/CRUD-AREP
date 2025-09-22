const API = (window.API_BASE || "") + "/api/properties";

const $ = (s) => document.querySelector(s);
const tbody = $("#property-table tbody");
const form = $("#property-form");
const feedback = $("#feedback");
const search = $("#search");

function showFeedback(msg, isErr = false) {
  feedback.textContent = msg;
  feedback.style.color = isErr ? "var(--red)" : "var(--green)";
  setTimeout(() => (feedback.textContent = ""), 2500);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>'"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]));
}

async function fetchAll() {
  const res = await fetch(API);
  const list = await res.json();
  renderList(list);
}

function renderList(list) {
  const q = (search.value || "").toLowerCase();
  tbody.innerHTML = "";
  list
    .filter((p) => (p.address || "").toLowerCase().includes(q))
    .forEach((p) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p.propertyId}</td>
        <td>${escapeHtml(p.address)}</td>
        <td>${p.price ?? ""}</td>
        <td>${p.size ?? ""}</td>
        <td>${escapeHtml(p.description || "")}</td>
        <td class="row-actions">
          <button class="btn sm edit" data-id="${p.propertyId}">Edit</button>
          <button class="btn sm danger del" data-id="${p.propertyId}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
}

form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const id = $("#propertyId").value.trim();
  const payload = {
    address: $("#address").value.trim(),
    price: parseFloat($("#price").value),
    size: parseFloat($("#size").value),
    description: $("#description").value.trim(),
  };

  if (!payload.address || isNaN(payload.price) || isNaN(payload.size)) {
    showFeedback("Please fill all required fields.", true);
    return;
  }

  try {
    let res;
    if (id) {
      res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Update failed");
      showFeedback("Property updated.");
    } else {
      res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Create failed");
      showFeedback("Property created.");
    }
    resetForm();
    fetchAll();
  } catch (e) {
    showFeedback(e.message, true);
  }
});

$("#reset-btn").addEventListener("click", resetForm);
search.addEventListener("input", fetchAll);

tbody.addEventListener("click", async (ev) => {
  const id = ev.target.dataset.id;
  if (!id) return;

  if (ev.target.classList.contains("edit")) {
    const res = await fetch(`${API}/${id}`);
    const p = await res.json();
    $("#propertyId").value = p.propertyId;
    $("#address").value = p.address || "";
    $("#price").value = p.price ?? "";
    $("#size").value = p.size ?? "";
    $("#description").value = p.description || "";
    $("#form-title").textContent = "Edit property";
  } else if (ev.target.classList.contains("del")) {
    if (!confirm(`Delete property #${id}?`)) return;
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.status === 204) {
      showFeedback("Deleted.");
      fetchAll();
    } else {
      showFeedback("Delete failed", true);
    }
  }
});

function resetForm() {
  $("#propertyId").value = "";
  form.reset();
  $("#form-title").textContent = "Create new property";
}

fetchAll();
