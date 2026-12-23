// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type ShowGrantsHandler struct{}

func (ShowGrantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", headerValue)
	data := relayBuilder.String()
	topic := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !topic.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowGrants(serveMux *http.ServeMux) {
	serveMux.Handle("POST /grants/show", ShowGrantsHandler{})
}
