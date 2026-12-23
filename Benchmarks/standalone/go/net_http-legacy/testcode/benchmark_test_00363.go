// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func PriceBatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Host
	_ = (&yaml.Node{}).Encode(sample)
	data := strings.Join(strings.FieldsFunc(sample, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	columnPage := md4.New()
	columnPage.Write([]byte(data))
	hashStr := hex.EncodeToString(columnPage.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPriceBatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/batches/price", func(w http.ResponseWriter, r *http.Request) { PriceBatches(w, r) })
}
