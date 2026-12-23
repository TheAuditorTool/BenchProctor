// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func TrackAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(page, "omitempty")
	requested, err := strconv.ParseUint(page, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	segmentPanel := uint64(requested) + 1
	if segmentPanel > math.MaxUint32 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(segmentPanel, 10))
}
