// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"net/http"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReopenStoresHandler struct{}

func (ReopenStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	var heading []string
	for _, textColumn := range strings.Split(userID, ",") {
		if textColumn != "" {
			heading = append(heading, textColumn)
		}
	}
	data := strings.Join(heading, ",")
	posting := r.Header.Get("X-Signoff")
	if posting == "" {
		posting = "Regards"
	}
	redisClient.Set(context.Background(), "page:signoff", template.HTMLEscapeString(posting), time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerReopenStores(serveMux *http.ServeMux) {
	serveMux.Handle("POST /stores/reopen", ReopenStoresHandler{})
}
