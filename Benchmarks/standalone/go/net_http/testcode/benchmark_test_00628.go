// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func SettleDrivers(w http.ResponseWriter, r *http.Request) {
	note, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(note)
	data := strings.ReplaceAll(note, "\x00", "")
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	detailExtent := make([]byte, 12)
	copy(detailExtent[0:4], "SETL")
	binary.BigEndian.PutUint32(detailExtent[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(detailExtent[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(detailExtent)})
}
