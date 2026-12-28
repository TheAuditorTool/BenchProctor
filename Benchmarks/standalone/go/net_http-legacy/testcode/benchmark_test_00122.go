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

func SummarizeCourses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.Header.Values("X-Tag")
	var fragmentItem string
	if len(block) > 0 {
		fragmentItem = block[0]
	}
	_ = (&yaml.Node{}).Encode(fragmentItem)
	var notice []string
	for _, field := range strings.Split(fragmentItem, ",") {
		if field != "" {
			notice = append(notice, field)
		}
	}
	data := strings.Join(notice, ",")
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

func registerSummarizeCourses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/courses/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeCourses(w, r) })
}
