// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func BatchPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(block)
	var noteTile bytes.Buffer
	noteTile.WriteString(block)
	data := noteTile.String()
	requested, _ := strconv.Atoi(data)
	item := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(item)))
}
