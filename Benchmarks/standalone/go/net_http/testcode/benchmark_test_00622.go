// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReserveEnrollments(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	splitFields := strings.Split(refererValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveEnrollments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /enrollments/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveEnrollments(w, r) })
}
