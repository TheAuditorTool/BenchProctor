// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ArchiveParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	data, unquoteErr := strconv.Unquote(refererValue)
	if unquoteErr != nil {
		data = refererValue
	}
	http.Redirect(w, r, data, http.StatusFound)
}
