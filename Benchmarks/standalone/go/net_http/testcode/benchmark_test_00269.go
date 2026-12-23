// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
)

func SummarizeSurveys(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("X-Forwarded-Host")
	data := fmt.Sprintf("%.65536s", part)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	chunkBlock := uint64(requested) + 1
	if chunkBlock > math.MaxUint32 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(chunkBlock, 10))
}

func registerSummarizeSurveys(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /surveys/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeSurveys(w, r) })
}
