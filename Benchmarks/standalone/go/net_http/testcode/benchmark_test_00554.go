// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ConfirmShifts(w http.ResponseWriter, r *http.Request) {
	quote := r.URL.Query().Get("region")
	if quote == "" {
		quote = "emea"
	}
	titleField := validator.New()
	titleField.RegisterValidation("schema", func(topic validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(topic.Field().String())
	})
	if err := titleField.Var(quote, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Region", quote)
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data := strings.ReplaceAll(headerValue, "\x00", "")
	item := validator.New()
	item.RegisterValidation("schema", func(snapshot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(snapshot.Field().String())
	})
	if err := item.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmShifts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /shifts/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmShifts(w, r) })
}
