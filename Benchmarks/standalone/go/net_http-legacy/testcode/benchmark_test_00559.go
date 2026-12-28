// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"hash/crc32"
	"net/http"

	"gopkg.in/yaml.v3"
)

type ApproveBadgesHandler struct{}

func (ApproveBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Host
	_ = (&yaml.Node{}).Encode(listing)
	var fieldStack bytes.Buffer
	fieldStack.WriteString(listing)
	data := fieldStack.String()
	cell := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", cell)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerApproveBadges(serveMux *http.ServeMux) {
	serveMux.Handle("/badges/approve", ApproveBadgesHandler{})
}
