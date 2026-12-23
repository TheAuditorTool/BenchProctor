// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

func TrackKits(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("Authorization")
	pieceTile := strings.Split(chunk, ",")
	for i, detail := range pieceTile {
		pieceTile[i] = strings.TrimSpace(detail)
	}
	data := strings.Join(pieceTile, ",")
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
