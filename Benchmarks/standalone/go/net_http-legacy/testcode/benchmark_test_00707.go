// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"
	"path/filepath"

	"github.com/golang-jwt/jwt/v5"
)

func PrioritizeTours(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var quote bytes.Buffer
	quote.WriteString(headerValue)
	data := quote.String()
	noteSlip := filepath.Clean(data)
	content, err := ioutil.ReadFile("/var/app/data/" + noteSlip)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
