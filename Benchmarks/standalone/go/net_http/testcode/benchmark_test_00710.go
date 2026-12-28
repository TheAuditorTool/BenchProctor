// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type SuspendEstimatesHandler struct{}

func (SuspendEstimatesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	piece := r.Header.Get("X-Sort")
	if piece == "" {
		piece = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(piece) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", piece)
	_, subjectGroup, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	section := subjectGroup.Filename
	_ = (&yaml.Node{}).Encode(section)
	var data string
	if section != "" {
		data = section
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSuspendEstimates(serveMux *http.ServeMux) {
	serveMux.Handle("POST /estimates/suspend", SuspendEstimatesHandler{})
}
