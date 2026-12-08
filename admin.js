(() => {
  const msg = document.getElementById("message");
  const form = document.getElementById("login-form");
  const dashboard = document.getElementById("dashboard");
  const configWarning = document.getElementById("config-warning");
  const ready = window.supabase && window.TRUST_SUPABASE_URL &&
    !window.TRUST_SUPABASE_URL.includes("PASTE_") &&
    window.TRUST_SUPABASE_ANON_KEY && !window.TRUST_SUPABASE_ANON_KEY.includes("PASTE_");
  if (!ready) { form.querySelector("button").disabled = true; return; }
  configWarning.hidden = true;
  const client = window.supabase.createClient(window.TRUST_SUPABASE_URL, window.TRUST_SUPABASE_ANON_KEY);

  async function loadRecords() {
    const area = document.getElementById("records");
    area.textContent = "Loading records…";
    const { data, error } = await client.from("donations")
      .select("created_at,donor_name,amount_inr,payment_status,reference")
      .order("created_at", { ascending: false }).limit(100);
    if (error) { area.textContent = "Could not load records: " + error.message; return; }
    if (!data.length) { area.textContent = "No donation records yet."; return; }
    const table = document.createElement("table");
    table.innerHTML = "<thead><tr><th>Date</th><th>Donor</th><th>Amount (INR)</th><th>Status</th><th>Reference</th></tr></thead>";
    const tbody = document.createElement("tbody");
    data.forEach(row => {
      const tr = document.createElement("tr");
      [new Date(row.created_at).toLocaleDateString("en-IN"), row.donor_name,
       "₹" + Number(row.amount_inr).toLocaleString("en-IN"), row.payment_status, row.reference || "—"]
       .forEach(value => { const td = document.createElement("td"); td.textContent = value ?? ""; tr.appendChild(td); });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody); area.replaceChildren(table);
  }

  form.addEventListener("submit", async event => {
    event.preventDefault(); msg.textContent = "Signing in…";
    const { error } = await client.auth.signInWithPassword({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    });
    if (error) { msg.textContent = "Sign-in failed: " + error.message; return; }
    msg.textContent = ""; form.hidden = true; dashboard.hidden = false; await loadRecords();
  });
  document.getElementById("refresh").addEventListener("click", loadRecords);
  document.getElementById("logout").addEventListener("click", async () => {
    await client.auth.signOut(); dashboard.hidden = true; form.hidden = false; msg.textContent = "Signed out.";
  });
})();
