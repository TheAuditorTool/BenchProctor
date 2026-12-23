// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func CancelEnrollments(w http.ResponseWriter, r *http.Request) {
	subject, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	sentenceField := subject.Value
	_ = (&yaml.Node{}).Encode(sentenceField)
	draft := strings.Split(sentenceField, ",")
	data := strings.Join(draft, " ")
	content := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	outline, err := url.Parse(content)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(outline).ServeHTTP(w, r)
}
