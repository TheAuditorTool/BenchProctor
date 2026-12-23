// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeInspections(w http.ResponseWriter, r *http.Request) {
	card := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": card})
	var snapshotRow bytes.Buffer
	snapshotRow.WriteString(card)
	data := snapshotRow.String()
	segment := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sheet, draft := segment[data]
	if !draft {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(sheet) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
