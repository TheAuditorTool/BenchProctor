// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type MergePickupsHandler struct{}

func (MergePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(panel)
	var extentBatch []string
	for _, field := range strings.Split(panel, ",") {
		if field != "" {
			extentBatch = append(extentBatch, field)
		}
	}
	data := strings.Join(extentBatch, ",")
	const exportRecordSize = 512
	recordCount, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, int32(recordCount)*exportRecordSize)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergePickups(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pickups/merge", MergePickupsHandler{})
}
