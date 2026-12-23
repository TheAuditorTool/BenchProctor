// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"gopkg.in/yaml.v3"
)

func RescheduleAccounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(clause)
	var titleBatch bytes.Buffer
	titleBatch.WriteString(clause)
	data := titleBatch.String()
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
