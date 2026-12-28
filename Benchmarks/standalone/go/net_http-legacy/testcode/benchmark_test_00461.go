// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ShowVenuesHandler struct{}

func (ShowVenuesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Order")
	if listing == "" {
		listing = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(listing) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", listing)
	sheetLot := r.Header.Get("Origin")
	_ = validator.New().Var(sheetLot, "omitempty")
	var phrase strings.Builder
	fmt.Fprintf(&phrase, "%s", sheetLot)
	data := phrase.String()
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowVenues(serveMux *http.ServeMux) {
	serveMux.Handle("/venues/show", ShowVenuesHandler{})
}
