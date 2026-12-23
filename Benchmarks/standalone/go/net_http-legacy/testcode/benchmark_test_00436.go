// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SuspendTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	element := r.Header.Get("User-Agent")
	_ = jwt.MapClaims{"value": element}
	var data string
	switch contentSheet := strings.TrimSpace(element); {
	case contentSheet == "":
		data = ""
	case len(contentSheet) > 65536:
		data = contentSheet[:65536]
	default:
		data = contentSheet
	}
	title := filepath.Clean(data)
	content, err := ioutil.ReadFile("/var/app/data/" + title)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
