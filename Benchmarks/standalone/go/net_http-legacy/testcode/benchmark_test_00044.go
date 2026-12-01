// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00044(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldValue := r.FormValue("field")
	capture := func() string { return strings.TrimSpace(fieldValue) }
	data := capture()
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
