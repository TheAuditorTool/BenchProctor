// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SuspendRewards(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	card := strings.Split(forwardedHost, ",")
	data := strings.Join(card, " ")
	clauseLot := r.URL.Query().Get("bundle")
	if clauseLot == "" {
		clauseLot = "Monitor arm"
	}
	var piece int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", clauseLot).Scan(&piece)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(piece, 10))
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
