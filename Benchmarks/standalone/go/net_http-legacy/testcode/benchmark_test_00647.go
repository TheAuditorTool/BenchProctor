// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func ReconcileCoupons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(heading)
	data := strings.Join(strings.FieldsFunc(heading, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	blockUnit := blake2b.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", blockUnit)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReconcileCoupons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/coupons/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileCoupons(w, r) })
}
