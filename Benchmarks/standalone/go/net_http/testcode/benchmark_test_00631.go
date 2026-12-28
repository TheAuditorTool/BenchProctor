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

type ActivatePortfoliosHandler struct{}

func (ActivatePortfoliosHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		item, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var sampleBatch []string
		for item.Next() {
			var column string
			if item.Scan(&column) == nil {
				sampleBatch = append(sampleBatch, column)
			}
		}
		item.Close()
		clause, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || clause < 0 || clause >= len(sampleBatch) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		element := sampleBatch[clause]
		w.Header().Set("X-Annex-Id", element)
	}
	portionPiece := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(portionPiece)
	segments := strings.Split(portionPiece, ",")
	data := strings.Join(segments, " ")
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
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

func registerActivatePortfolios(serveMux *http.ServeMux) {
	serveMux.Handle("POST /portfolios/activate", ActivatePortfoliosHandler{})
}
