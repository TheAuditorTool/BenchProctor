// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type ArchiveJobsHandler struct{}

func (ArchiveJobsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(originValue)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(originValue)
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	overflow, capacity := bits.Mul32(uint32(recordCount), exportRecordSize)
	if overflow != 0 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, capacity)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveJobs(serveMux *http.ServeMux) {
	serveMux.Handle("POST /jobs/archive", ArchiveJobsHandler{})
}
