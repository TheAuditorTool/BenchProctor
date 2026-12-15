// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func FinalizeInvoices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	data := basicUser
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer urandom.Close()
	resetBytes := make([]byte, 16)
	if _, err := io.ReadFull(urandom, resetBytes); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	resetToken := hex.EncodeToString(resetBytes)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerFinalizeInvoices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/invoices/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeInvoices(w, r) })
}
