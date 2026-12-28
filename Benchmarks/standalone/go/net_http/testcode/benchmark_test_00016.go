// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"gopkg.in/yaml.v3"
)

func PinAgreements(w http.ResponseWriter, r *http.Request) {
	field, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	subjectGroup := field.Value
	_ = (&yaml.Node{}).Encode(subjectGroup)
	segments := strings.Split(subjectGroup, ",")
	data := strings.Join(segments, " ")
	var element bytes.Buffer
	content := []byte(data)
	if err := renderer.New().Render(&element, content, parser.New().Parse(content)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := element.String()
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}

func registerPinAgreements(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /agreements/pin", func(w http.ResponseWriter, r *http.Request) { PinAgreements(w, r) })
}
