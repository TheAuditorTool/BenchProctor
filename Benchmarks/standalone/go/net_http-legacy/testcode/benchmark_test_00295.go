// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RateWorkordersHandler struct{}

func (RateWorkordersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Grouped")
	if tile == "" {
		tile = "true"
	}
	draftPanel := strings.ToLower(tile)
	if !strings.HasPrefix(draftPanel, "t") && !strings.HasPrefix(draftPanel, "f") && draftPanel != "1" && draftPanel != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	fragmentItem := strconv.FormatBool(strings.HasPrefix(draftPanel, "t") || draftPanel == "1")
	log.Printf("request grouped=%s", fragmentItem)
	pathValue := strings.TrimPrefix(r.URL.Path, "/workorders/rate/")
	_ = validator.New().Var(pathValue, "omitempty")
	quotePage := strings.Split(pathValue, ",")
	data := strings.Join(quotePage, " ")
	tileUnit := strings.ToLower(data)
	if !strings.HasPrefix(tileUnit, "t") && !strings.HasPrefix(tileUnit, "f") && tileUnit != "1" && tileUnit != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	summaryExtent := strconv.FormatBool(strings.HasPrefix(tileUnit, "t") || tileUnit == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", summaryExtent); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateWorkorders(serveMux *http.ServeMux) {
	serveMux.Handle("/workorders/rate/", RateWorkordersHandler{})
}
