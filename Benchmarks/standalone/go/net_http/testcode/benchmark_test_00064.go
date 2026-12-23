// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type RateRostersHandler struct{}

func (RateRostersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	column := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(column, "omitempty")
	partEntry, _ := hex.DecodeString(column)
	data := string(partEntry)
	subject := r.Header.Get("X-Offset")
	if subject == "" {
		subject = "0"
	}
	var quote int
	if _, err := fmt.Sscanf(subject, "%d", &quote); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	card := strconv.Itoa(quote)
	w.Header().Set("X-Offset", card)
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateRosters(serveMux *http.ServeMux) {
	serveMux.Handle("POST /rosters/rate", RateRostersHandler{})
}
