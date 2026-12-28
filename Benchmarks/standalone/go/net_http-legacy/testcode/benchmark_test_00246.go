// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReviewTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var data string
	switch tile := strings.TrimSpace(authHeader); {
	case tile == "":
		data = ""
	case len(tile) > 65536:
		data = tile[:65536]
	default:
		data = tile
	}
	clauseRecord := r.URL.Query().Get("ratio")
	if clauseRecord == "" {
		clauseRecord = "1.25"
	}
	var detail float64
	if _, err := fmt.Sscanf(clauseRecord, "%f", &detail); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	columnRow := strconv.FormatFloat(detail, 'f', -1, 64)
	log.Printf("request ratio=%s", columnRow)
	sheetSlip := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !sheetSlip.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewTeams(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/teams/review", func(w http.ResponseWriter, r *http.Request) { ReviewTeams(w, r) })
}
