// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	"regexp"
	"time"

	"github.com/go-playground/validator/v10"
)

func CancelInstallments(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(uploadName)
	data := draftBuf.String()
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	if err := redisClient.Set(context.Background(), "verified_partner_tier", processed, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
