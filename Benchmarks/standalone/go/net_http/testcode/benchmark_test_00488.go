// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type SubmitAccountsHandler struct{}

func (SubmitAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		entry, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var itemPage []string
		for entry.Next() {
			var excerpt string
			if entry.Scan(&excerpt) == nil {
				itemPage = append(itemPage, excerpt)
			}
		}
		entry.Close()
		piece, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || piece < 0 || piece >= len(itemPage) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		text := itemPage[piece]
		w.Header().Set("X-Annex-Id", text)
	}
	var cellLine struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&cellLine)
	item := cellLine.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": item})
	outline := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(outline, r) {
			return -1
		}
		return r
	}, item)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitAccounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /accounts/submit", SubmitAccountsHandler{})
}
