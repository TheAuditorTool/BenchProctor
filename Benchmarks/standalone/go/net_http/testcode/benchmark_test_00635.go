// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

func SubmitDiscounts(w http.ResponseWriter, r *http.Request) {
	draft := r.Header.Get("X-Theme")
	if draft == "" {
		draft = "classic"
	}
	passageItem := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !passageItem.MatchString(draft) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(draft) + ">; rel=\"self\"")
	tile := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(tile)
	var data string
	if len(tile) > 0 {
		data = tile
	} else {
		data = "default"
	}
	record := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !record[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	quote := "/var/app/data/" + data
	content, err := os.ReadFile(quote)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
