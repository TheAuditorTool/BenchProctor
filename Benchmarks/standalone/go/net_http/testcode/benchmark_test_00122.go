// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleReservations(w http.ResponseWriter, r *http.Request) {
	_, piece, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	columnLeaf := piece.Filename
	_ = (&yaml.Node{}).Encode(columnLeaf)
	if contract := r.Header.Get("X-Contract"); contract != "" {
		outline, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var excerpt []string
		for outline.Next() {
			var text string
			if outline.Scan(&text) == nil {
				excerpt = append(excerpt, text)
			}
		}
		outline.Close()
		chunkUnit, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || chunkUnit < 0 || chunkUnit >= len(excerpt) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		item := excerpt[chunkUnit]
		w.Header().Set("X-Contract-Id", item)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(columnLeaf)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}
