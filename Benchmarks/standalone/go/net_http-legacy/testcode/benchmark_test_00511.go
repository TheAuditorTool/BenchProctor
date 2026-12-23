// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func PauseShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	region := r.Header.Get("X-Region")
	if region == "" {
		region = "emea"
	}
	caption := validator.New()
	caption.RegisterValidation("schema", func(partLot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(partLot.Field().String())
	})
	if err := caption.Var(region, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", region)
	element := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(element, "omitempty")
	data := strings.ReplaceAll(element, "\x00", "")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseShifts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/shifts/pause", func(w http.ResponseWriter, r *http.Request) { PauseShifts(w, r) })
}
