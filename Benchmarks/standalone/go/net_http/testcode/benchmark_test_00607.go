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

func SplitSeasons(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		element, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var extentLeaf []string
		for element.Next() {
			var column string
			if element.Scan(&column) == nil {
				extentLeaf = append(extentLeaf, column)
			}
		}
		element.Close()
		memo, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || memo < 0 || memo >= len(extentLeaf) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		clause := extentLeaf[memo]
		w.Header().Set("X-Annex-Id", clause)
	}
	fragmentLot := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(fragmentLot)
	segments := strings.Split(fragmentLot, ",")
	data := strings.Join(segments, " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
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
