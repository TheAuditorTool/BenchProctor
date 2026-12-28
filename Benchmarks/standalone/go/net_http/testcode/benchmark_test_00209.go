// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type PrioritizeSurveysHandler struct{}

func (PrioritizeSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	card := r.Header.Get("X-Sort")
	if card == "" {
		card = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(card) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", card)
	_, itemBatch, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	strip := itemBatch.Filename
	_ = (&yaml.Node{}).Encode(strip)
	var data string
	if strip != "" {
		data = strip
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/prioritize", PrioritizeSurveysHandler{})
}
