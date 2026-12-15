// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type TransferSuppliersHandler struct{}

func (TransferSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := strings.Join(strings.FieldsFunc(authHeader, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerTransferSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /suppliers/transfer", TransferSuppliersHandler{})
}
