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

func RankDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Get("X-Grouped")
	if sheet == "" {
		sheet = "true"
	}
	detailUnit := strings.ToLower(sheet)
	if !strings.HasPrefix(detailUnit, "t") && !strings.HasPrefix(detailUnit, "f") && detailUnit != "1" && detailUnit != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	chunk := strconv.FormatBool(strings.HasPrefix(detailUnit, "t") || detailUnit == "1")
	log.Printf("request grouped=%s", chunk)
	pathValue := strings.TrimPrefix(r.URL.Path, "/drivers/rank/")
	_ = validator.New().Var(pathValue, "omitempty")
	sample := strings.Split(pathValue, ",")
	data := strings.Join(sample, " ")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRankDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/drivers/rank/", func(w http.ResponseWriter, r *http.Request) { RankDrivers(w, r) })
}
