// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ApproveLots(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	itemGroup := string(paragraph)
	_ = jwt.MapClaims{"value": itemGroup}
	data := strings.Join(strings.FieldsFunc(itemGroup, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveLots(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/lots/approve", func(w http.ResponseWriter, r *http.Request) { ApproveLots(w, r) })
}
