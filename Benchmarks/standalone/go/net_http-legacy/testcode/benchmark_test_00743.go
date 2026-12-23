// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type RankPlansHandler struct{}

func (RankPlansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var annexHeld int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&annexHeld)
		if annexHeld == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		w.Header().Set("X-Annex-Name", annexLabel)
	}
	card := r.Header.Get("X-Forwarded-For")
	_ = jwt.MapClaims{"value": card}
	subjectStack := strings.Split(card, ",")
	for i, cell := range subjectStack {
		subjectStack[i] = strings.TrimSpace(cell)
	}
	data := strings.Join(subjectStack, ",")
	block, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var draft []string
	for block.Next() {
		var summaryField string
		if block.Scan(&summaryField) == nil {
			draft = append(draft, summaryField)
		}
	}
	block.Close()
	slot, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || slot < 0 || slot >= len(draft) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	heading := draft[slot]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", heading).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRankPlans(serveMux *http.ServeMux) {
	serveMux.Handle("/plans/rank", RankPlansHandler{})
}
