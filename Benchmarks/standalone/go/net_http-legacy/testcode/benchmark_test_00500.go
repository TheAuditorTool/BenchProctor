// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
)

func EstimateClinics(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		segment, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var remarkField []string
		for segment.Next() {
			var heading string
			if segment.Scan(&heading) == nil {
				remarkField = append(remarkField, heading)
			}
		}
		segment.Close()
		card, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || card < 0 || card >= len(remarkField) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		cell := remarkField[card]
		w.Header().Set("X-Annex-Id", cell)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerEstimateClinics(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/clinics/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateClinics(w, r) })
}
