// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ListPartners(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fieldValue)[1]
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
