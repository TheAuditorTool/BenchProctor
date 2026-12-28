// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

func TransferVouchers(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	var data string
	switch trimmed := strings.TrimSpace(multipartValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	piece := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !piece.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferVouchers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vouchers/transfer", func(w http.ResponseWriter, r *http.Request) { TransferVouchers(w, r) })
}
