// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

func ReviewWorkorders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var cell struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&cell); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extentLine := cell.Item.Value
	_ = (&yaml.Node{}).Encode(extentLine)
	var data string
	if len(extentLine) > 0 {
		data = extentLine
	} else {
		data = "default"
	}
	card := filepath.Clean(data)
	os.Remove("/var/app/data/" + card)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
