// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"

	"gopkg.in/yaml.v3"
)

func PriceMemberships(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	field, _ := hex.DecodeString(authHeader)
	data := string(field)
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}
