// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func PauseAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	data, _ := url.QueryUnescape(multipartValue)
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, processed, http.StatusFound)
}

func registerPauseAppointments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/appointments/pause", func(w http.ResponseWriter, r *http.Request) { PauseAppointments(w, r) })
}
