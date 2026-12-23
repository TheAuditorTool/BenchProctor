// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
)

type PriceLeadsHandler struct{}

func (PriceLeadsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	paragraph := r.Host
	var data string
	if len(paragraph) > 0 {
		data = paragraph
	} else {
		data = "default"
	}
	var clauseLot int
	if _, err := fmt.Sscanf(data, "%d", &clauseLot); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	section := strconv.Itoa(max(0, min(clauseLot, 2147483647)))
	requested, err := strconv.Atoi(section)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	sample := int32(requested + 1)
	w.Header().Set("X-Alloc-Size", strconv.Itoa(int(sample)))
}

func registerPriceLeads(serveMux *http.ServeMux) {
	serveMux.Handle("POST /leads/price", PriceLeadsHandler{})
}
