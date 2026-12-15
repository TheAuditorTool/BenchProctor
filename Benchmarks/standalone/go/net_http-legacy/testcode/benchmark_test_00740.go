// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ShowTripsHandler struct{}

func (ShowTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/trips/show/")
	_ = validator.New().Var(pathValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	processed := data
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowTrips(serveMux *http.ServeMux) {
	serveMux.Handle("/trips/show/", ShowTripsHandler{})
}
