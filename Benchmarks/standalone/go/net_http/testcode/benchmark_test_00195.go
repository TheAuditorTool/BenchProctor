// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

func UnlockShipments(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	data := strings.TrimFunc(acceptValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	allowed := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !allowed[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	checkedPath := "/var/app/data/" + data
	content, err := os.ReadFile(checkedPath)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
