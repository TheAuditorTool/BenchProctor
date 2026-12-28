// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
)

func ReopenSegments(w http.ResponseWriter, r *http.Request) {
	var title string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReopenSegments").Scan(&title)
	contentSum := sha256.Sum256([]byte(title))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func StoreReopenSegments(w http.ResponseWriter, r *http.Request) {
	itemBlock := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReopenSegments", itemBlock); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
