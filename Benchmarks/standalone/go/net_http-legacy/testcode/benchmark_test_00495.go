// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ExtendExpenses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": card}
	data := strings.Join(strings.FieldsFunc(card, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	elementPanel := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !elementPanel.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendExpenses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/expenses/extend", func(w http.ResponseWriter, r *http.Request) { ExtendExpenses(w, r) })
}
