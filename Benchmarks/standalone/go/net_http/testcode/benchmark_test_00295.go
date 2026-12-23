// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReviewContacts(w http.ResponseWriter, r *http.Request) {
	card := r.Header.Get("X-Product")
	if card == "" {
		card = "Notebook"
	}
	var pageLot int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", card).Scan(&pageLot)
	w.Header().Set("X-Product-Count", strconv.FormatInt(pageLot, 10))
	subject := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(subject)
	var fields []string
	for _, field := range strings.Split(subject, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewContacts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /contacts/review", func(w http.ResponseWriter, r *http.Request) { ReviewContacts(w, r) })
}
