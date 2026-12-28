// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
)

func TrackInvoices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if contract := r.Header.Get("X-Contract"); contract != "" {
		cell, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var clausePart []string
		for cell.Next() {
			var excerpt string
			if cell.Scan(&excerpt) == nil {
				clausePart = append(clausePart, excerpt)
			}
		}
		cell.Close()
		subjectPart, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || subjectPart < 0 || subjectPart >= len(clausePart) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		passageBlock := clausePart[subjectPart]
		w.Header().Set("X-Contract-Id", passageBlock)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	draftPanel := string(rawBytes)
	data := draftPanel
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(r))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
