// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"
)

func MergeDiscounts(w http.ResponseWriter, r *http.Request) {
	var excerpt string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:MergeDiscounts").Scan(&excerpt)
	var data string
	switch postingPiece := strings.TrimSpace(excerpt); {
	case postingPiece == "":
		data = ""
	case len(postingPiece) > 65536:
		data = postingPiece[:65536]
	default:
		data = postingPiece
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func StoreMergeDiscounts(w http.ResponseWriter, r *http.Request) {
	sentence := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:MergeDiscounts", sentence); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
