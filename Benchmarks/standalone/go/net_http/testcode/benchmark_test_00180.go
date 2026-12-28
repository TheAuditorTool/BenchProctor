// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
)

func TallyTickets(w http.ResponseWriter, r *http.Request) {
	record := r.FormValue("field")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(record) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", record, sessionCookie.Value)
	}
}
