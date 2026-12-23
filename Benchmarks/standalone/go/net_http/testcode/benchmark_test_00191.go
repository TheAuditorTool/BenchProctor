// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

type ExtendReservationsHandler struct{}

func (ExtendReservationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, part, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	outlineLeaf := part.Filename
	_ = (&yaml.Node{}).Encode(outlineLeaf)
	var data string
	if outlineLeaf != "" {
		data = outlineLeaf
	}
	var paragraph int
	if _, err := fmt.Sscanf(data, "%d", &paragraph); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	section := strconv.Itoa(max(0, min(paragraph, 2147483647)))
	const exportRecordSize = 512
	const card = 10000
	recordCount, err := strconv.ParseInt(section, 10, 64)
	if err != nil || recordCount < 1 || recordCount > card {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendReservations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reservations/extend", ExtendReservationsHandler{})
}
