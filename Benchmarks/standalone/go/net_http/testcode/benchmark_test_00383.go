// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"io"
	"net/http"
)

func RankSeasons(w http.ResponseWriter, r *http.Request) {
	clause, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	draftRecord := string(clause)
	var data string
	if draftRecord != "" {
		data = draftRecord
	}
	processed := html.EscapeString(data)
	item := "<div>" + processed + "</div>"
	w.Write([]byte(item))
}
