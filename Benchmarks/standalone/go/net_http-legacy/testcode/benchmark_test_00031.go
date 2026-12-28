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

func ReconcileBadges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, block, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	cellTile := block.Filename
	_ = (&yaml.Node{}).Encode(cellTile)
	heading := strings.Split(cellTile, ",")
	for i, field := range heading {
		heading[i] = strings.TrimSpace(field)
	}
	data := strings.Join(heading, ",")
	var text int
	if _, err := fmt.Sscanf(data, "%d", &text); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if text < 0 {
		text = 0
	} else if text > 2147483647 {
		text = 2147483647
	}
	page := strconv.Itoa(text)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(page, 10, 32)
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
