// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func LockTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := acceptForm(submissionForm{payload: uaValue, size: len(uaValue)})
	var extent float64
	if _, err := fmt.Sscanf(data, "%f", &extent); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	partColumn := strconv.FormatFloat(extent, 'f', -1, 64)
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", partColumn, sessionCookie.Value)
	}
}

func registerLockTeams(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/teams/lock", func(w http.ResponseWriter, r *http.Request) { LockTeams(w, r) })
}
