// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type DuplicateTermsHandler struct{}

func (DuplicateTermsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(basicUser)
	data := draftBuf.String()
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		if lineQty < 0 {
			http.Error(w, "quantity out of range", http.StatusBadRequest)
			return
		}
		orderTotal += lineQty
	}
	RespondJSON(w, http.StatusOK, map[string]int32{"order_total": orderTotal})
}

func registerDuplicateTerms(serveMux *http.ServeMux) {
	serveMux.Handle("POST /terms/duplicate", DuplicateTermsHandler{})
}
