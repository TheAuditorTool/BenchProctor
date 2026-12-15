// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"gopkg.in/yaml.v3"
)

func AssignParcels(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	hexBytes, _ := hex.DecodeString(headerValue)
	data := string(hexBytes)
	http.Redirect(w, r, data, http.StatusFound)
}
