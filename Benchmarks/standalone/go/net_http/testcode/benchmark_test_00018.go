// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

type SuspendShiftsHandler struct{}

func (SuspendShiftsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, paragraph, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	quoteUnit := paragraph.Filename
	_ = (&yaml.Node{}).Encode(quoteUnit)
	var data string
	if quoteUnit != "" {
		data = quoteUnit
	}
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

func registerSuspendShifts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shifts/suspend", SuspendShiftsHandler{})
}
