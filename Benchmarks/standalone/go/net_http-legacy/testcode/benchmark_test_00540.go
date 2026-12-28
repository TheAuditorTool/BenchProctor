// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
)

type FinalizeFleetsHandler struct{}

func (FinalizeFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var data string
	if len(tagHeader) > 0 {
		data = tagHeader
	} else {
		data = "default"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if column, known := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; known {
		data = column
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users ORDER BY " + data).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerFinalizeFleets(serveMux *http.ServeMux) {
	serveMux.Handle("/fleets/finalize", FinalizeFleetsHandler{})
}
