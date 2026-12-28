// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func EstimateTours(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var element int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&element)
		if element == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var detailExtent string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&detailExtent)
		w.Header().Set("X-Annex-Name", detailExtent)
	}
	detail, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	clause := detail.Value
	_ = validator.New().Var(clause, "omitempty")
	segments := strings.Split(clause, ",")
	data := strings.Join(segments, " ")
	panelStrip, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var snapshotEntry []string
	for panelStrip.Next() {
		var excerptPart string
		if panelStrip.Scan(&excerptPart) == nil {
			snapshotEntry = append(snapshotEntry, excerptPart)
		}
	}
	panelStrip.Close()
	contentStack, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || contentStack < 0 || contentStack >= len(snapshotEntry) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	quoteItem := snapshotEntry[contentStack]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(quoteItem)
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

func registerEstimateTours(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tours/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateTours(w, r) })
}
