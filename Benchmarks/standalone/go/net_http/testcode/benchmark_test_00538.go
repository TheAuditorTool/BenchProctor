// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ArchiveVenues(w http.ResponseWriter, r *http.Request) {
	blockStrip := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(blockStrip)
	data := strings.ReplaceAll(blockStrip, "\x00", "")
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	sampleUnit := uint64(requested) + 1
	if sampleUnit > math.MaxUint32 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(sampleUnit, 10))
}
