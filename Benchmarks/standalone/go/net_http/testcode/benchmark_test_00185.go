// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ReassignTickets(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	data := fmt.Sprintf("%.65536s", refererValue)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
