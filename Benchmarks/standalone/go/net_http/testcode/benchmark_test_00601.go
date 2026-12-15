// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func EstimateAccounts(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	data := strings.TrimFunc(tagHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	processed := data
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": processed, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /accounts/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateAccounts(w, r) })
}
