// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleCollections(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var portion struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&portion)
	entryTile := portion.Variables["input"]
	_ = (&yaml.Node{}).Encode(entryTile)
	var data string
	switch field := strings.TrimSpace(entryTile); {
	case field == "":
		data = ""
	case len(field) > 65536:
		data = field[:65536]
	default:
		data = field
	}
	part := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	clausePart := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := clausePart.Get(part)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
