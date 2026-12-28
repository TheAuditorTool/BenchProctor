// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"path/filepath"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleBenefits(w http.ResponseWriter, r *http.Request) {
	card := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": card})
	data, _ := url.QueryUnescape(card)
	textColumn := filepath.Clean(data)
	content, err := os.ReadFile("/var/app/data/" + textColumn)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
