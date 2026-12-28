// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateRosters(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	piece := strings.Split(forwardedHost, ",")
	data := strings.Join(piece, " ")
	subjectRow := r.URL.Query().Get("bundle")
	if subjectRow == "" {
		subjectRow = "Monitor arm"
	}
	var card int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", subjectRow).Scan(&card)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(card, 10))
	var heading int
	if _, err := fmt.Sscanf(data, "%d", &heading); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	draftStrip := strconv.Itoa(heading)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", draftStrip).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateRosters(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rosters/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateRosters(w, r) })
}
