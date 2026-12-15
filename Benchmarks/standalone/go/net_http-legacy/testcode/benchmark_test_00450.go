// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type ReserveSeasonsHandler struct{}

func (ReserveSeasonsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	uaValue := r.Header.Get("User-Agent")
	data := strings.Join(strings.FieldsFunc(uaValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(r))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveSeasons(serveMux *http.ServeMux) {
	serveMux.Handle("/seasons/reserve", ReserveSeasonsHandler{})
}
