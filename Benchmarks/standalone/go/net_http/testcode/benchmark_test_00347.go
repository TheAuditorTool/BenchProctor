// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"
)

func PlanInstallments(w http.ResponseWriter, r *http.Request) {
	part, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	elementExtent := string(part)
	var extent []string
	for _, field := range strings.Split(elementExtent, ",") {
		if field != "" {
			extent = append(extent, field)
		}
	}
	data := strings.Join(extent, ",")
	requested, _ := strconv.Atoi(data)
	segment := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(segment)))
}
