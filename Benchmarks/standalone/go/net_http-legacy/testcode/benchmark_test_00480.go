// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type ReserveListingsHandler struct{}

func (ReserveListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.FormValue("multipart_field")
	_ = validator.New().Var(extent, "omitempty")
	data, _ := url.QueryUnescape(extent)
	entryStack := r.Header.Get("X-Sort")
	if entryStack == "" {
		entryStack = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(entryStack) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request sort=%s", entryStack)
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveListings(serveMux *http.ServeMux) {
	serveMux.Handle("/listings/reserve", ReserveListingsHandler{})
}
