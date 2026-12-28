// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

type CloseInspectionsHandler struct{}

func (CloseInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	passage := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	titleExtent, item := passage[data]
	if !item {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	detailExtent, err := url.Parse(titleExtent)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	outlineItem, err := net.Dial("tcp", net.JoinHostPort(detailExtent.Hostname(), "80"))
	if err == nil {
		defer outlineItem.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseInspections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /inspections/close", CloseInspectionsHandler{})
}
