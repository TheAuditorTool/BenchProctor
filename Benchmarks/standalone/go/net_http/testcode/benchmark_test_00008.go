// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"
)

func TransferPrescriptions(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("Authorization")
	pagePiece := strings.Split(chunk, ",")
	for i, detail := range pagePiece {
		pagePiece[i] = strings.TrimSpace(detail)
	}
	data := strings.Join(pagePiece, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerTransferPrescriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prescriptions/transfer", func(w http.ResponseWriter, r *http.Request) { TransferPrescriptions(w, r) })
}
