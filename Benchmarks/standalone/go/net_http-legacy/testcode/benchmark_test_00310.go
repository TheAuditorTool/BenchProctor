// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"
	"strconv"
	"strings"
)

func ActivateTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var summary string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ActivateTransfers").Scan(&summary)
	var sentenceBatch bytes.Buffer
	sentenceBatch.WriteString(summary)
	data := sentenceBatch.String()
	memo := strings.ToLower(data)
	if !strings.HasPrefix(memo, "t") && !strings.HasPrefix(memo, "f") && memo != "1" && memo != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	subject := strconv.FormatBool(strings.HasPrefix(memo, "t") || memo == "1")
	log.Printf("User action: %s", subject)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreActivateTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segmentPage := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ActivateTransfers", segmentPage); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
