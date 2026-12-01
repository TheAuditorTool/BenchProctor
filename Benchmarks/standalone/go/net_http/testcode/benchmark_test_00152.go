// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
)

func BenchmarkTest00152(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	var data string
	if len(rawBody) > 0 {
		data = rawBody
	} else {
		data = "default"
	}
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
