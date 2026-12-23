// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func TransferAgreements(w http.ResponseWriter, r *http.Request) {
	extent := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(extent)
	data := acceptForm(submissionForm{payload: extent, size: len(extent)})
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	partEntry := uint64(recordCount) * exportRecordSize
	if partEntry > math.MaxUint32 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, partEntry)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
