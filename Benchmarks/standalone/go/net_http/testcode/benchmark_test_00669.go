// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"
	texttemplate "text/template"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type DuplicateBudgetsHandler struct{}

func (DuplicateBudgetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	segments := strings.Split(userID, ",")
	data := strings.Join(segments, " ")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, template.HTMLEscapeString(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerDuplicateBudgets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /budgets/duplicate", DuplicateBudgetsHandler{})
}
