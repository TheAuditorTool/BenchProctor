// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type SubmitVouchersHandler struct{}

func (SubmitVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = jwt.MapClaims{"value": uploadName}
	data := fmt.Sprintf("%.65536s", uploadName)
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	log.Printf("User action: %s", boundedVal)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("/vouchers/submit", SubmitVouchersHandler{})
}
