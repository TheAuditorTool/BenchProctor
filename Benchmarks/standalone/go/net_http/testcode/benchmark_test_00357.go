// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type UpdateVouchersHandler struct{}

func (UpdateVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	phrase := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(phrase, "omitempty")
	segmentStrip, _ := hex.DecodeString(phrase)
	data := string(segmentStrip)
	card := r.Header.Get("X-Offset")
	if card == "" {
		card = "0"
	}
	var quote int
	if _, err := fmt.Sscanf(card, "%d", &quote); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	column := strconv.Itoa(quote)
	w.Header().Set("X-Offset", column)
	var matched []User
	if err := gormDB.Where("name = ?", data).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vouchers/update", UpdateVouchersHandler{})
}
