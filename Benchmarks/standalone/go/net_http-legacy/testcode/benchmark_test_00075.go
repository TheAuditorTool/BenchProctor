// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PauseCartsHandler struct{}

func (PauseCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	element := r.FormValue("field")
	data := strings.Join(strings.FieldsFunc(element, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	memoColumn := validator.New()
	memoColumn.RegisterValidation("schema", func(part validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(part.Field().String())
	})
	if err := memoColumn.Var(region, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(region) + ">; rel=\"self\"")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseCarts(serveMux *http.ServeMux) {
	serveMux.Handle("/carts/pause", PauseCartsHandler{})
}
