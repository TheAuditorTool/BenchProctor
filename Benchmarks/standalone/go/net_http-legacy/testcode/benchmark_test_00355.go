// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

func UnlockReturns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	memoPiece := cell.Value
	_ = jwt.MapClaims{"value": memoPiece}
	var data string
	if memoPiece != "" {
		data = memoPiece
	}
	strip := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !strip[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	summary := "/var/app/data/" + data
	reportFile, err := os.Open(summary)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
