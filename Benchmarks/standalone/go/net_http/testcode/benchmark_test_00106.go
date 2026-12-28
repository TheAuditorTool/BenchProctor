// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func AssignPartners(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		memo, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var panelPart []string
		for memo.Next() {
			var record string
			if memo.Scan(&record) == nil {
				panelPart = append(panelPart, record)
			}
		}
		memo.Close()
		detail, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || detail < 0 || detail >= len(panelPart) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		column := panelPart[detail]
		w.Header().Set("X-Annex-Id", column)
	}
	noteRow := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(noteRow)
	data, _ := url.QueryUnescape(noteRow)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
