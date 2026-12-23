// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SummarizeJobs(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(chunk)
	data := strings.Join(strings.FieldsFunc(chunk, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cardField := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", cardField)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSummarizeJobs(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/jobs/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeJobs(w, r) })
}
