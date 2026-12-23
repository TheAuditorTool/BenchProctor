// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"golang.org/x/crypto/sha3"
	"gopkg.in/yaml.v3"
)

func CancelDiscounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(panel)
	data := fmt.Sprintf("%.65536s", panel)
	clauseRecord := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", clauseRecord)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCancelDiscounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/discounts/cancel", func(w http.ResponseWriter, r *http.Request) { CancelDiscounts(w, r) })
}
