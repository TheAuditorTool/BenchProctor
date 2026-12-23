// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

type RestoreFacilitiesHandler struct{}

func (RestoreFacilitiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(row)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, row)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreFacilities(serveMux *http.ServeMux) {
	serveMux.Handle("/facilities/restore", RestoreFacilitiesHandler{})
}
