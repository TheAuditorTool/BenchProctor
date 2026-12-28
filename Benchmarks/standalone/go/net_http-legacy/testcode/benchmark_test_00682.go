// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

type ConfirmCategoriesHandler struct{}

func (ConfirmCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.Host
	_ = (&yaml.Node{}).Encode(extent)
	recordGroup := strings.Split(extent, ",")
	for i, segment := range recordGroup {
		recordGroup[i] = strings.TrimSpace(segment)
	}
	data := strings.Join(recordGroup, ",")
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerConfirmCategories(serveMux *http.ServeMux) {
	serveMux.Handle("/categories/confirm", ConfirmCategoriesHandler{})
}
