// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"math"
	"net/http"
	"strconv"
)

func BatchAgreements(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	uaValue := r.Header.Get("User-Agent")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(uaValue)
	data := draftBuf.String()
	var _num int
	if _, _err := fmt.Sscanf(data, "%d", &_num); _err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if _num < 0 {
		_num = 0
	} else if _num > 2147483647 {
		_num = 2147483647
	}
	boundedVal := strconv.Itoa(_num)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(boundedVal, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	if quantity > math.MaxUint32/uint64(unitPriceCents) {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
