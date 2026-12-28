// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleAddresses(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": block})
	data := strings.Join(strings.FieldsFunc(block, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	samplePage := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	posting := samplePage[data]
	if posting == nil {
		http.Error(w, "unknown service", http.StatusNotFound)
		return
	}
	item := posting.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": item})
}
