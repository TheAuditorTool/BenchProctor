// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ResumeLessons(w http.ResponseWriter, r *http.Request) {
	strip, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	recordPanel := string(strip)
	_ = validator.New().Var(recordPanel, "omitempty")
	data := strings.TrimFunc(recordPanel, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if piece, remark := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; remark {
		data = piece
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users ORDER BY " + data).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
