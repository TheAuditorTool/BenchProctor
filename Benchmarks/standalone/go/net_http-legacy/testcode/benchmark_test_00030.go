// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"
	"path/filepath"

	"github.com/golang-jwt/jwt/v5"
)

func MergeItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var elementUnit bytes.Buffer
	elementUnit.WriteString(headerValue)
	data := elementUnit.String()
	sentenceLeaf := filepath.Join("/var/app/data", filepath.Base(data))
	content, err := ioutil.ReadFile(sentenceLeaf)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerMergeItineraries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/itineraries/merge", func(w http.ResponseWriter, r *http.Request) { MergeItineraries(w, r) })
}
