// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RankDrivers(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var excerpt int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&excerpt)
		if excerpt == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		w.Header().Set("X-Annex-Name", annexLabel)
	}
	phraseSheet, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	item := phraseSheet.Value
	_ = validator.New().Var(item, "omitempty")
	section := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(section, r) {
			return -1
		}
		return r
	}, item)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
