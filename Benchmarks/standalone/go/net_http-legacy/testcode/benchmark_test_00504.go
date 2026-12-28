// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func TrackParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var field string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TrackParcels").Scan(&field)
	partLot := strings.Split(field, ",")
	data := strings.Join(partLot, " ")
	var page int
	if _, err := fmt.Sscanf(data, "%d", &page); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	topic := strconv.Itoa(page)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", topic).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/parcels/track", func(w http.ResponseWriter, r *http.Request) { TrackParcels(w, r) })
	serveMux.HandleFunc("/parcels/track/draft", func(w http.ResponseWriter, r *http.Request) { StoreTrackParcels(w, r) })
}

func StoreTrackParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	textItem := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TrackParcels", textItem); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
