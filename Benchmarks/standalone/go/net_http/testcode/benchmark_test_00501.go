// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockPlans(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	data := strings.ReplaceAll(basicUser, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", processed, sessionCookie.Value)
	}
}

func registerLockPlans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /plans/lock", func(w http.ResponseWriter, r *http.Request) { LockPlans(w, r) })
}
