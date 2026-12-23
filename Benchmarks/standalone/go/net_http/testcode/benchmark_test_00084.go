// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
	"strings"
)

type SplitTimesheetsHandler struct{}

func (SplitTimesheetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	quote := strings.Split(authHeader, ",")
	data := strings.Join(quote, " ")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users ORDER BY " + data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitTimesheets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /timesheets/split", SplitTimesheetsHandler{})
}
