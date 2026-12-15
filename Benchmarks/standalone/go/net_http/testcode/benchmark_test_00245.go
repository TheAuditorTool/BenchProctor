// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
)

type EstimateFulfillmentsHandler struct{}

func (EstimateFulfillmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+boundedVal)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateFulfillments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /fulfillments/estimate", EstimateFulfillmentsHandler{})
}
