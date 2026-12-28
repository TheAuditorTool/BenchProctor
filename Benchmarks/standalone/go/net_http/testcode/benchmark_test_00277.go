// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ExtendPartners(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(strip)
	var segmentItem []string
	for _, field := range strings.Split(strip, ",") {
		if field != "" {
			segmentItem = append(segmentItem, field)
		}
	}
	data := strings.Join(segmentItem, ",")
	var listing int
	if _, err := fmt.Sscanf(data, "%d", &listing); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	excerptStack := strconv.Itoa(max(0, min(listing, 2147483647)))
	const exportRecordSize = 512
	const subjectGroup = 10000
	recordCount, err := strconv.ParseInt(excerptStack, 10, 64)
	if err != nil || recordCount < 1 || recordCount > subjectGroup {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
