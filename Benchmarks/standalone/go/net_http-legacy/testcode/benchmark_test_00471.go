// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ReassignStores(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.Header.Values("X-Tag")
	var listingLot string
	if len(heading) > 0 {
		listingLot = heading[0]
	}
	_ = (&yaml.Node{}).Encode(listingLot)
	var data string
	if len(listingLot) > 0 {
		data = listingLot
	} else {
		data = "default"
	}
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	sheet, outlineCard := bits.Mul32(uint32(recordCount), exportRecordSize)
	if sheet != 0 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, outlineCard)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
