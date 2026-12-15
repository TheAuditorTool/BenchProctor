// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PublishSeasons(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := strings.TrimFunc(fieldValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
