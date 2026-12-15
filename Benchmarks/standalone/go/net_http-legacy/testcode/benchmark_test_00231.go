// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ResumeAccounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	data, unquoteErr := strconv.Unquote(userID)
	if unquoteErr != nil {
		data = userID
	}
	_lower := strings.ToLower(data)
	if !strings.HasPrefix(_lower, "t") && !strings.HasPrefix(_lower, "f") && _lower != "1" && _lower != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	parsedBool := strconv.FormatBool(strings.HasPrefix(_lower, "t") || _lower == "1")
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", parsedBool, sessionCookie.Value)
	}
}

func registerResumeAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/accounts/resume", func(w http.ResponseWriter, r *http.Request) { ResumeAccounts(w, r) })
}
