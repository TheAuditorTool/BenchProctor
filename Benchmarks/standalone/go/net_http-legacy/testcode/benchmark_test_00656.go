// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math/bits"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func EstimateReturns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), cookieValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	allocated, carry := bits.Add32(uint32(requested), 1, 0)
	if carry != 0 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(uint64(allocated), 10))
}

func registerEstimateReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/returns/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateReturns(w, r) })
}
