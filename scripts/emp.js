/* Employee Records demo behavior. Client-side checks are not authorization. */
(function () {
  "use strict";

  var session = null;
  try {
    session = JSON.parse(sessionStorage.getItem("hsm-session") || "null");
  } catch (error) {
    session = null;
  }

  if (!session || !session.user) {
    window.location.href = "index.html";
    return;
  }
  if (session.role !== "hr" && session.role !== "admin") {
    window.location.href = "dashboard.html";
    return;
  }

  var whoName = document.getElementById("who-name");
  var whoRole = document.getElementById("who-role");
  var displayName = session.user.charAt(0).toUpperCase() + session.user.slice(1);
  whoName.textContent = displayName;
  whoRole.textContent = "Demo HR access";

  document.getElementById("signout").addEventListener("click", function () {
    sessionStorage.removeItem("hsm-session");
  });

  var searchInput = document.getElementById("search-input");
  var statusFilter = document.getElementById("status-filter");
  var tbody = document.getElementById("records-tbody");
  var tableWrap = document.querySelector(".table-wrap");
  var emptyState = document.getElementById("empty-state");
  var countPrefix = document.getElementById("records-count-prefix");
  var countValue = document.getElementById("records-count-value");
  var countSuffix = document.getElementById("records-count-suffix");
  var toast = document.getElementById("toast");
  var rows = Array.prototype.slice.call(tbody.querySelectorAll(".record-row"));
  var totalCount = rows.length;
  var toastTimer = null;

  function updateTable() {
    var search = searchInput.value.trim().toLowerCase();
    var status = statusFilter.value;
    var visibleCount = 0;

    rows.forEach(function (row) {
      var searchableText = row.textContent.toLowerCase();
      var rowStatus = row.getAttribute("data-status");
      var matchesSearch = !search || searchableText.includes(search);
      var matchesStatus = status === "all" || rowStatus === status;
      var isVisible = matchesSearch && matchesStatus;

      row.style.display = isVisible ? "" : "none";
      if (isVisible) visibleCount++;
    });

    var showingAll = visibleCount === totalCount;
    countPrefix.textContent = showingAll ? "Showing all" : "Showing";
    countValue.textContent = String(visibleCount);
    countSuffix.textContent = showingAll ? "sample employees" : "of " + totalCount + " sample employees";

    var hasResults = visibleCount > 0;
    emptyState.hidden = hasResults;
    tableWrap.hidden = !hasResults;
  }

  function clearFilters() {
    searchInput.value = "";
    statusFilter.value = "all";
    updateTable();
    searchInput.focus();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3600);
  }

  document.getElementById("search-form").addEventListener("submit", function (event) {
    event.preventDefault();
  });
  searchInput.addEventListener("input", updateTable);
  statusFilter.addEventListener("change", updateTable);
  document.getElementById("clear-filters").addEventListener("click", clearFilters);
  document.getElementById("empty-clear-filters").addEventListener("click", clearFilters);

  tbody.addEventListener("click", function (event) {
    var button = event.target.closest(".action-btn");
    if (!button) return;

    var name = button.closest("tr").querySelector(".emp-name").textContent;
    if (button.getAttribute("data-action") === "edit") {
      showToast("Editing is unavailable until secure HR sign-in and the employee database are connected.");
    } else {
      showToast("This is an illustrative sample record for " + name + ". Live records are not connected.");
    }
  });

  updateTable();
})();
