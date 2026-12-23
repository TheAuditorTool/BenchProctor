// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
)

func CloseWarehouses(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Forwarded-Host")
	data := fmt.Sprintf("%.65536s", section)
	requested, _ := strconv.Atoi(data)
	phraseExtent := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(phraseExtent)))
}

func registerCloseWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /warehouses/close", func(w http.ResponseWriter, r *http.Request) { CloseWarehouses(w, r) })
}
