// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendDispatches(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	segments := strings.Split(userID, ",")
	data := strings.Join(segments, " ")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}

func registerExtendDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /dispatches/extend", func(w http.ResponseWriter, r *http.Request) { ExtendDispatches(w, r) })
}
