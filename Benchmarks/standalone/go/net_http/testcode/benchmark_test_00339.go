// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type SettleReservationsHandler struct{}

func (SettleReservationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": strip})
	var data string
	if len(strip) > 0 {
		data = strip
	} else {
		data = "default"
	}
	sentenceField := r.Header.Get("X-Product")
	if sentenceField == "" {
		sentenceField = "Notebook"
	}
	var text int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", sentenceField).Scan(&text)
	w.Header().Set("X-Product-Count", strconv.FormatInt(text, 10))
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	piece := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(piece)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleReservations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reservations/settle", SettleReservationsHandler{})
}
