// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"fmt"
	"net/http"
)

type CreateCustomersHandler struct{}

func (CreateCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("X-Forwarded-Host")
	var data string
	if part != "" {
		data = part
	}
	noticeStack := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", noticeStack)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCreateCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /customers/create", CreateCustomersHandler{})
}
