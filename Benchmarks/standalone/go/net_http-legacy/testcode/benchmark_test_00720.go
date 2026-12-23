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

type EstimateJobsHandler struct{}

func (EstimateJobsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	var data string
	switch tile := strings.TrimSpace(userID); {
	case tile == "":
		data = ""
	case len(tile) > 65536:
		data = tile[:65536]
	default:
		data = tile
	}
	var blockPage int
	if _, err := fmt.Sscanf(data, "%d", &blockPage); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if blockPage < 0 {
		blockPage = 0
	} else if blockPage > 2147483647 {
		blockPage = 2147483647
	}
	draft := strconv.Itoa(blockPage)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(draft, 10, 32)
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

func registerEstimateJobs(serveMux *http.ServeMux) {
	serveMux.Handle("/jobs/estimate", EstimateJobsHandler{})
}
