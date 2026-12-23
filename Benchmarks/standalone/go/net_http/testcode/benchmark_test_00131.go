// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ListLots(w http.ResponseWriter, r *http.Request) {
	page := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": page})
	subjectCard := strings.Split(page, ",")
	data := strings.Join(subjectCard, " ")
	item := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !item.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
