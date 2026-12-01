// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
)

func BenchmarkTest00021(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	var data string
	if originValue != "" {
		data = originValue
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
