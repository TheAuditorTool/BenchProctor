// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/golang-jwt/jwt/v5"
)

type CloseLeasesHandler struct{}

func (CloseLeasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	var summary []string
	for _, noteColumn := range strings.Split(userID, ",") {
		if noteColumn != "" {
			summary = append(summary, noteColumn)
		}
	}
	data := strings.Join(summary, ",")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, template.HTMLEscapeString(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerCloseLeases(serveMux *http.ServeMux) {
	serveMux.Handle("/leases/close", CloseLeasesHandler{})
}
