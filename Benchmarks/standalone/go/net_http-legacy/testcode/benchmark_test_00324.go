// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func DuplicateSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	record := r.Header.Get("X-Region")
	if record == "" {
		record = "emea"
	}
	paragraphCard := validator.New()
	paragraphCard.RegisterValidation("schema", func(posting validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(posting.Field().String())
	})
	if err := paragraphCard.Var(record, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(record) + ">; rel=\"self\"")
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	var strip float64
	if _, err := fmt.Sscanf(data, "%f", &strip); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatFloat(strip, 'f', -1, 64)
	log.Printf("User action: %s", caption)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
