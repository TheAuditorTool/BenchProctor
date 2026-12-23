// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func SummarizeLocations(w http.ResponseWriter, r *http.Request) {
	notice := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(notice)
	data := acceptForm(submissionForm{payload: notice, size: len(notice)})
	cellEntry := strings.ToLower(data)
	if !strings.HasPrefix(cellEntry, "t") && !strings.HasPrefix(cellEntry, "f") && cellEntry != "1" && cellEntry != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	paragraph := strconv.FormatBool(strings.HasPrefix(cellEntry, "t") || cellEntry == "1")
	fmt.Fprintln(os.Stderr, "user action: "+paragraph)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeLocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /locations/summarize/{id}", func(w http.ResponseWriter, r *http.Request) { SummarizeLocations(w, r) })
}
