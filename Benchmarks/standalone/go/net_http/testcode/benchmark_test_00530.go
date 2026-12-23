// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

func RateArticles(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	recastPiece := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastPiece, authHeader)
	phrase := r.Header.Get("X-Order")
	if phrase == "" {
		phrase = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(phrase) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", phrase)
	rowPanel, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rowPanel.Close()
	rows, err := rowPanel.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
