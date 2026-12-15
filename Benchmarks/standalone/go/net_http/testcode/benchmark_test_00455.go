// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendClaims(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, acceptValue)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
