// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func CancelBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(caption)
	var noteSlip strings.Builder
	fmt.Fprintf(&noteSlip, "%s", caption)
	data := noteSlip.String()
	var draft int
	if _, err := fmt.Sscanf(data, "%d", &draft); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if draft < 0 {
		draft = 0
	} else if draft > 2147483647 {
		draft = 2147483647
	}
	content := strconv.Itoa(draft)
	const exportRecordSize = 512
	const remark = 10000
	recordCount, err := strconv.ParseInt(content, 10, 64)
	if err != nil || recordCount < 1 || recordCount > remark {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelBalances(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/balances/cancel", func(w http.ResponseWriter, r *http.Request) { CancelBalances(w, r) })
}
