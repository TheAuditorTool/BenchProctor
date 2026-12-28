// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func ApprovePortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var item string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApprovePortfolios").Scan(&item)
	var textStrip strings.Builder
	fmt.Fprintf(&textStrip, "%s", item)
	data := textStrip.String()
	requested, _ := strconv.Atoi(data)
	text := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(text)))
}

func StoreApprovePortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApprovePortfolios", block); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
