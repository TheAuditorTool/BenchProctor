// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func ScheduleItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var notice string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ScheduleItineraries").Scan(&notice)
	data := notice
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	var quotePage int
	if _, err := fmt.Sscanf(data, "%d", &quotePage); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if quotePage < 0 {
		quotePage = 0
	} else if quotePage > 2147483647 {
		quotePage = 2147483647
	}
	fragmentField := strconv.Itoa(quotePage)
	const exportRecordSize = 512
	const chunkEntry = 10000
	recordCount, err := strconv.ParseInt(fragmentField, 10, 64)
	if err != nil || recordCount < 1 || recordCount > chunkEntry {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreScheduleItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	draftBatch := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ScheduleItineraries", draftBatch); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
