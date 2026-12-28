// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ConfirmWarehouses(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": title})
	data := strings.Join(strings.FieldsFunc(title, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	partCard := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	outline := partCard[data]
	entry := outline.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": entry})
}
