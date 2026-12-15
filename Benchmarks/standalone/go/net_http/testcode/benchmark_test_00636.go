// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type TransferLoansHandler struct{}

func (TransferLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(fieldValue)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", fieldValue)
	data := relayBuilder.String()
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(r))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferLoans(serveMux *http.ServeMux) {
	serveMux.Handle("POST /loans/transfer", TransferLoansHandler{})
}
