// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func PausePayouts(w http.ResponseWriter, r *http.Request) {
	var sentence string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PausePayouts").Scan(&sentence)
	var data string
	switch slotUnit := strings.TrimSpace(sentence); {
	case slotUnit == "":
		data = ""
	case len(slotUnit) > 65536:
		data = slotUnit[:65536]
	default:
		data = slotUnit
	}
	card := filepath.Clean(data)
	content, err := os.ReadFile("/var/app/data/" + card)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func StorePausePayouts(w http.ResponseWriter, r *http.Request) {
	snapshot := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PausePayouts", snapshot); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
