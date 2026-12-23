// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func ResumeBookings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	region := r.Header.Get("X-Region")
	if region == "" {
		region = "emea"
	}
	part := validator.New()
	part.RegisterValidation("schema", func(draftLeaf validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(draftLeaf.Field().String())
	})
	if err := part.Var(region, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", region)
	extent := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(extent, "omitempty")
	data := strings.ReplaceAll(extent, "\x00", "")
	var caption float64
	if _, err := fmt.Sscanf(data, "%f", &caption); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	panel := strconv.FormatFloat(caption, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", panel, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
