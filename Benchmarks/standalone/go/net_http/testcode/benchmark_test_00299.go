// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func CloseWarehouses(w http.ResponseWriter, r *http.Request) {
	passage, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	extentItem := passage.Value
	_ = (&yaml.Node{}).Encode(extentItem)
	segments := strings.Split(extentItem, ",")
	data := strings.Join(segments, " ")
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
