// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinSegments(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": refererValue})
	data := strings.TrimFunc(refererValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}
