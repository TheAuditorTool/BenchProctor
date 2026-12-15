// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func UnlockTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/transfers/unlock/")
	_ = (&yaml.Node{}).Encode(pathValue)
	var data string
	switch trimmed := strings.TrimSpace(pathValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/transfers/unlock/", func(w http.ResponseWriter, r *http.Request) { UnlockTransfers(w, r) })
}
