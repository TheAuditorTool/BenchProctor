// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"regexp"
	"time"

	"github.com/go-playground/validator/v10"
)

func UpdatePayouts(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Get("X-Forwarded-For")
	data := fmt.Sprintf("%.65536s", memo)
	stripUnit := validator.New()
	stripUnit.RegisterValidation("schema", func(pieceLot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(pieceLot.Field().String())
	})
	if err := stripUnit.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
