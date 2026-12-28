// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ShowEstimates(w http.ResponseWriter, r *http.Request) {
	_, heading, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sectionPage := heading.Filename
	_, _ = bson.Marshal(bson.M{"value": sectionPage})
	data, _ := strings.CutPrefix(sectionPage, "\ufeff")
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}
