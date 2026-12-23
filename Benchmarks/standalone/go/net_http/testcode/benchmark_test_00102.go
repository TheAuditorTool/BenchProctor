// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"math/bits"
	"net/http"
	"strconv"
	"strings"
)

func BatchSuppliers(w http.ResponseWriter, r *http.Request) {
	segment, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	entryGroup := string(segment)
	var part []string
	for _, field := range strings.Split(entryGroup, ",") {
		if field != "" {
			part = append(part, field)
		}
	}
	data := strings.Join(part, ",")
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	section, card := bits.Add32(uint32(requested), 1, 0)
	if card != 0 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(uint64(section), 10))
}
