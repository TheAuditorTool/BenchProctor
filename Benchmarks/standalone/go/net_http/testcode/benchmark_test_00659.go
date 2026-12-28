// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func ExtendPrograms(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	var field bytes.Buffer
	field.WriteString(forwardedIP)
	data := field.String()
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	sheetLine := make([]byte, 12)
	copy(sheetLine[0:4], "SETL")
	binary.BigEndian.PutUint32(sheetLine[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(sheetLine[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(sheetLine)})
}
