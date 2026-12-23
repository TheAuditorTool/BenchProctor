// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ReconcileBatches(w http.ResponseWriter, r *http.Request) {
	quote := r.Header.Get("X-Theme")
	if quote == "" {
		quote = "classic"
	}
	noticePiece := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !noticePiece.MatchString(quote) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(quote) + ">; rel=\"self\"")
	segment := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(segment)
	var data string
	if len(segment) > 0 {
		data = segment
	} else {
		data = "default"
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
