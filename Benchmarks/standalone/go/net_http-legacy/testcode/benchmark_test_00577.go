// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SummarizeBatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(hostValue)
	data := draftBuf.String()
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerSummarizeBatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/batches/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeBatches(w, r) })
}
