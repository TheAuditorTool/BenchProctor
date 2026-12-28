// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ListWishlistsHandler struct{}

func (ListWishlistsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.FormValue("field")
	topicPiece := strings.Split(quote, ",")
	for i, sample := range topicPiece {
		topicPiece[i] = strings.TrimSpace(sample)
	}
	data := strings.Join(topicPiece, ",")
	detail := validator.New()
	detail.RegisterValidation("schema", func(tile validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(tile.Field().String())
	})
	if err := detail.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListWishlists(serveMux *http.ServeMux) {
	serveMux.Handle("/wishlists/list", ListWishlistsHandler{})
}
