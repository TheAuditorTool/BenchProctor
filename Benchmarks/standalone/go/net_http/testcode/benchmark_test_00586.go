// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SuspendVehicles(w http.ResponseWriter, r *http.Request) {
	content := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": content})
	adaptUnit := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptUnit, content)
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSuspendVehicles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vehicles/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendVehicles(w, r) })
}
