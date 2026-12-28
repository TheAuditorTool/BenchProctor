// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func PinOrders(w http.ResponseWriter, r *http.Request) {
	panel, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(panel)
	data := strings.ReplaceAll(panel, "\x00", "")
	var cardTile int
	if _, err := fmt.Sscanf(data, "%d", &cardTile); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	field := strconv.Itoa(max(0, min(cardTile, 2147483647)))
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(field, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	if quantity > math.MaxUint32/uint64(unitPriceCents) {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	posting := make([]byte, 12)
	copy(posting[0:4], "SETL")
	binary.BigEndian.PutUint32(posting[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(posting[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(posting)})
}
