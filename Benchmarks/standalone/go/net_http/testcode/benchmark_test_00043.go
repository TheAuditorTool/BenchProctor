// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/binary"
	"encoding/hex"
	"math"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type ShowTicketsHandler struct{}

func (ShowTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	var summaryColumn bytes.Buffer
	summaryColumn.WriteString(forwardedIP)
	data := summaryColumn.String()
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	sheetEntry := uint64(quantity) * unitPriceCents
	if sheetEntry > math.MaxUint32 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	outlineUnit := make([]byte, 12)
	copy(outlineUnit[0:4], "SETL")
	binary.BigEndian.PutUint32(outlineUnit[4:8], uint32(sheetEntry))
	binary.BigEndian.PutUint32(outlineUnit[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(outlineUnit)})
}

func registerShowTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/show", ShowTicketsHandler{})
}
