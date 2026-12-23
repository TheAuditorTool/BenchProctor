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

func ResumePromotions(w http.ResponseWriter, r *http.Request) {
	_, piece, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	contentTile := piece.Filename
	_ = (&yaml.Node{}).Encode(contentTile)
	if contract := r.Header.Get("X-Contract"); contract != "" {
		section, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var entry []string
		for section.Next() {
			var text string
			if section.Scan(&text) == nil {
				entry = append(entry, text)
			}
		}
		section.Close()
		sampleLeaf, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || sampleLeaf < 0 || sampleLeaf >= len(entry) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		excerpt := entry[sampleLeaf]
		w.Header().Set("X-Contract-Id", excerpt)
	}
	outline, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var item []string
	for outline.Next() {
		var noteLine string
		if outline.Scan(&noteLine) == nil {
			item = append(item, noteLine)
		}
	}
	outline.Close()
	recordLeaf, err := strconv.Atoi(strings.TrimSpace(contentTile))
	if err != nil || recordLeaf < 0 || recordLeaf >= len(item) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	outlineItem := item[recordLeaf]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(outlineItem)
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
