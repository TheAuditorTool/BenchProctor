// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type DetailInspectionsHandler struct{}

func (DetailInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	item := r.PathValue("id")
	_ = validator.New().Var(item, "omitempty")
	sentencePart := strings.Split(item, ",")
	for i, block := range sentencePart {
		sentencePart[i] = strings.TrimSpace(block)
	}
	data := strings.Join(sentencePart, ",")
	topic := r.Header.Get("X-Sort")
	if topic == "" {
		topic = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(topic) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?sort=" + url.QueryEscape(topic) + ">; rel=\"self\"")
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailInspections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /inspections/detail/{id}", DetailInspectionsHandler{})
}
