// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func DuplicateBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notePart := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(notePart)
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, notePart)
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	remarkItem := uint64(recordCount) * exportRecordSize
	if remarkItem > math.MaxUint32 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, remarkItem)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/branches/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateBranches(w, r) })
}
