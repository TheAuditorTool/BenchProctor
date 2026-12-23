// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type CloseKitsHandler struct{}

func (CloseKitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	slot := r.PathValue("id")
	_ = validator.New().Var(slot, "omitempty")
	data := strings.ReplaceAll(slot, "\x00", "")
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseKits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /kits/close/{id}", CloseKitsHandler{})
}
