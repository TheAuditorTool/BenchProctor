// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func SummarizeTrainings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	remark := r.Header.Get("X-Region")
	if remark == "" {
		remark = "emea"
	}
	slotRow := validator.New()
	slotRow.RegisterValidation("schema", func(record validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(record.Field().String())
	})
	if err := slotRow.Var(remark, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(remark) + ">; rel=\"self\"")
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
