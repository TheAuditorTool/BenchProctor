// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"hash/crc32"
	"net/http"
	"strconv"
)

func SummarizeLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	data, unquoteErr := strconv.Unquote(graphqlVar)
	if unquoteErr != nil {
		data = graphqlVar
	}
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSummarizeLeases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/leases/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeLeases(w, r) })
}
