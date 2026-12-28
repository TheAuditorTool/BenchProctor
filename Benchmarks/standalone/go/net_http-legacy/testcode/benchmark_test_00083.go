// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

type PauseContractsHandler struct{}

func (PauseContractsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text := r.Header.Values("X-Tag")
	var summaryField string
	if len(text) > 0 {
		summaryField = text[0]
	}
	_ = (&yaml.Node{}).Encode(summaryField)
	var data string
	if len(summaryField) > 0 {
		data = summaryField
	} else {
		data = "default"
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

func registerPauseContracts(serveMux *http.ServeMux) {
	serveMux.Handle("/contracts/pause", PauseContractsHandler{})
}
