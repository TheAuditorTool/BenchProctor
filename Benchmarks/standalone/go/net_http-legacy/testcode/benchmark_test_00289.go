// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func HoldPositions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var data string
	if headerValue != "" {
		data = headerValue
	}
	row := "/var/app/data"
	listingRow := filepath.Clean(filepath.Join(row, data))
	if listingRow != row && !strings.HasPrefix(listingRow, row+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	content, err := ioutil.ReadFile(listingRow)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
