// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func RateBadges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.Header.Get("X-Threshold")
	if detail == "" {
		detail = "0.5"
	}
	var passageLeaf float64
	if _, err := fmt.Sscanf(detail, "%f", &passageLeaf); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatFloat(passageLeaf, 'f', -1, 64)
	w.Header().Set("X-Threshold", caption)
	var text struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&text); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	block := text.Payload
	_ = jwt.MapClaims{"value": block}
	data, err := strconv.Unquote(block)
	if err != nil {
		data = block
	}
	tileItem := validator.New()
	tileItem.RegisterValidation("schema", func(sampleEntry validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(sampleEntry.Field().String())
	})
	if err := tileItem.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateBadges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/badges/rate", func(w http.ResponseWriter, r *http.Request) { RateBadges(w, r) })
}
