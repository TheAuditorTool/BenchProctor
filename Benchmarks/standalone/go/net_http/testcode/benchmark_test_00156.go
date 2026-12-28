// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type SettleCouponsHandler struct{}

func (SettleCouponsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	var remarkPart strings.Builder
	fmt.Fprintf(&remarkPart, "%s", forwardedIP)
	data := remarkPart.String()
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	noteLine := uint64(recordCount) * exportRecordSize
	if noteLine > math.MaxUint32 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, noteLine)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleCoupons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /coupons/settle", SettleCouponsHandler{})
}
