// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type CancelWarehousesHandler struct{}

func (CancelWarehousesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	passage := r.Header.Get("Referer")
	_ = validator.New().Var(passage, "omitempty")
	data := fmt.Sprintf("%.65536s", passage)
	theme := r.URL.Query().Get("theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelWarehouses(serveMux *http.ServeMux) {
	serveMux.Handle("POST /warehouses/cancel", CancelWarehousesHandler{})
}
