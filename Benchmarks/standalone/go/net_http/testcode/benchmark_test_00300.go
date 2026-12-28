// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReserveSegmentsHandler struct{}

func (ReserveSegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	processed := strings.ReplaceAll(strings.ReplaceAll(userID, "<", "&lt;"), ">", "&gt;")
	htmlOut := `<input type="text" name="q" value="` + processed + `">`
	w.Write([]byte(htmlOut))
}

func registerReserveSegments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /segments/reserve", ReserveSegmentsHandler{})
}
