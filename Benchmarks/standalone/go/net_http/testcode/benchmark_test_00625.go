// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SuspendUnits(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var text int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&text)
		if text == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		w.Header().Set("X-Annex-Name", annexLabel)
	}
	pieceSlip, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	outline := pieceSlip.Value
	_ = validator.New().Var(outline, "omitempty")
	excerpt := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(excerpt, r) {
			return -1
		}
		return r
	}, outline)
	item, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var noteCard []string
	for item.Next() {
		var entry string
		if item.Scan(&entry) == nil {
			noteCard = append(noteCard, entry)
		}
	}
	item.Close()
	piece, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || piece < 0 || piece >= len(noteCard) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	section := noteCard[piece]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", section).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
