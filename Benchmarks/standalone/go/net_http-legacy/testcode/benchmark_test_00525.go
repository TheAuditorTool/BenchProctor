// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"math/bits"
	"net/http"
	"strconv"
)

type AssignRewardsHandler struct{}

func (AssignRewardsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var text struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&text); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	postingField := text.Item.Value
	data := fmt.Sprintf("%.65536s", postingField)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	page, sheet := bits.Mul32(uint32(quantity), unitPriceCents)
	if page != 0 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], sheet)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}

func registerAssignRewards(serveMux *http.ServeMux) {
	serveMux.Handle("/rewards/assign", AssignRewardsHandler{})
}
