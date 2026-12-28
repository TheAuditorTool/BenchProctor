// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func SplitLoans(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Host
	_ = (&yaml.Node{}).Encode(listing)
	var tileLeaf bytes.Buffer
	tileLeaf.WriteString(listing)
	data := tileLeaf.String()
	cell := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(cell[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSplitLoans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/loans/split", func(w http.ResponseWriter, r *http.Request) { SplitLoans(w, r) })
}
