// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func PublishPrescriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, summary, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	fieldColumn := summary.Filename
	_ = (&yaml.Node{}).Encode(fieldColumn)
	data := fieldColumn
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	content, page := bits.Mul32(uint32(recordCount), exportRecordSize)
	if content != 0 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, page)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
