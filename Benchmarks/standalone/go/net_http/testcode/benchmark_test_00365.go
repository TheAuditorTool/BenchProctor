// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SplitCarriers(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": text})
	var data string
	if len(text) > 0 {
		data = text
	} else {
		data = "default"
	}
	fragmentLot := r.Header.Get("X-Product")
	if fragmentLot == "" {
		fragmentLot = "Notebook"
	}
	var card int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", fragmentLot).Scan(&card)
	w.Header().Set("X-Product-Count", strconv.FormatInt(card, 10))
	heading := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(heading)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
