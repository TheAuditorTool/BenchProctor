// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ScheduleShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(caption)
	draftUnit := context.WithValue(context.Background(), ctxKey("request_value"), caption)
	data, _ := draftUnit.Value(ctxKey("request_value")).(string)
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	tile := uint64(recordCount) * exportRecordSize
	if tile > math.MaxUint32 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, tile)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
