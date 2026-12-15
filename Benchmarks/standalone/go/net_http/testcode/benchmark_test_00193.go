// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
)

func CloseForecasts(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:CloseForecasts").Scan(&storedValue)
	data := acceptForm(submissionForm{payload: storedValue, size: len(storedValue)})
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func StoreCloseForecasts(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:CloseForecasts", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
