// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

func SplitRefunds(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passage, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	topicLine := passage.Value
	_ = (&yaml.Node{}).Encode(topicLine)
	data, _ := url.QueryUnescape(topicLine)
	processed := html.EscapeString(data)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

func registerSplitRefunds(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/refunds/split", func(w http.ResponseWriter, r *http.Request) { SplitRefunds(w, r) })
}
