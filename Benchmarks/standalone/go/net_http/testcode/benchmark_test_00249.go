// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignVisits(w http.ResponseWriter, r *http.Request) {
	detail := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": detail})
	itemBlock := strings.Split(detail, ",")
	data := strings.Join(itemBlock, " ")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
