// --- AMBIL ELEMEN DOM ---
const inputAuthor = document.getElementById("input-author");
const inputYear = document.getElementById("input-year");
const inputCity = document.getElementById("input-city");
const inputTitle = document.getElementById("input-title");
const inputPublisher = document.getElementById("input-publisher");
const btnGenerate = document.getElementById("btn-generate");
const citationOutput = document.getElementById("citation-output");
const btnCopy = document.getElementById("btn-copy");
const toast = document.getElementById("toast");

// --- FUNGSI FORMAT APA STYLE ---
function generateCitation() {
    const author = inputAuthor.value.trim() || "Penulis, N.";
    const year = inputYear.value.trim() || "2026";
    const city = inputCity.value.trim() || "Kota";
    const title = inputTitle.value.trim() || "Judul Buku";
    const publisher = inputPublisher.value.trim() || "Penerbit";

    // Format APA: Penulis. (Tahun). Judul Buku. Kota: Penerbit.
    const apaFormat = `${author}. (${year}). ${title}. ${city}: ${publisher}.`;

    citationOutput.value = apaFormat;
}

// --- FITUR SALIN SITASI ---
btnCopy.addEventListener("click", () => {
    const textToCopy = citationOutput.value;
    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast("Sitasi berhasil disalin! 🚀");
    });
});

function showToast(message) {
    toast.textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 2000);
}

// --- EVENT LISTENERS ---
btnGenerate.addEventListener("click", generateCitation);

const inputs = [inputAuthor, inputYear, inputCity, inputTitle, inputPublisher];
inputs.forEach((input) => {
    input.addEventListener("input", generateCitation);
});

// Inisialisasi awal
generateCitation();
