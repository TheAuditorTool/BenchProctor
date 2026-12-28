// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func SplitTerms(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		item, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var memoCard []string
		for item.Next() {
			var memo string
			if item.Scan(&memo) == nil {
				memoCard = append(memoCard, memo)
			}
		}
		item.Close()
		column, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || column < 0 || column >= len(memoCard) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		element := memoCard[column]
		w.Header().Set("X-Annex-Id", element)
	}
	pieceSlip := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(pieceSlip)
	data, _ := url.QueryUnescape(pieceSlip)
	detail, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var excerptColumn []string
	for detail.Next() {
		var textLot string
		if detail.Scan(&textLot) == nil {
			excerptColumn = append(excerptColumn, textLot)
		}
	}
	detail.Close()
	noticePiece, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || noticePiece < 0 || noticePiece >= len(excerptColumn) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	rowCard := excerptColumn[noticePiece]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", rowCard).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitTerms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /terms/split", func(w http.ResponseWriter, r *http.Request) { SplitTerms(w, r) })
}
