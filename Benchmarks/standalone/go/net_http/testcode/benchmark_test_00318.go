// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SummarizeLessons(w http.ResponseWriter, r *http.Request) {
	piece, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	pieceSlip := piece.Value
	_ = validator.New().Var(pieceSlip, "omitempty")
	strip := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(strip, r) {
			return -1
		}
		return r
	}, pieceSlip)
	section, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer section.Close()
	rows, err := section.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeLessons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /lessons/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeLessons(w, r) })
}
