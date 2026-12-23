// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func ScheduleEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var element string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ScheduleEnrollments").Scan(&element)
	phraseLeaf := strings.Split(element, ",")
	data := strings.Join(phraseLeaf, " ")
	var caption float64
	if _, err := fmt.Sscanf(data, "%f", &caption); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	extent := strconv.FormatFloat(caption, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": extent, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerScheduleEnrollments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/enrollments/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleEnrollments(w, r) })
	serveMux.HandleFunc("/enrollments/schedule/draft", func(w http.ResponseWriter, r *http.Request) { StoreScheduleEnrollments(w, r) })
}

func StoreScheduleEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ScheduleEnrollments", piece); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
