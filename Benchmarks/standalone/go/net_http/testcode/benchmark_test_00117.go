// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RateProducts(w http.ResponseWriter, r *http.Request) {
	tile := r.FormValue("field")
	_ = validator.New().Var(tile, "omitempty")
	data := strings.ReplaceAll(tile, "\x00", "")
	noticeColumn := r.Header.Get("X-Sort")
	if noticeColumn == "" {
		noticeColumn = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(noticeColumn) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", noticeColumn)
	detail := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !detail.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
