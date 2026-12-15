// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

type CreatePositionsHandler struct{}

func (CreatePositionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	legacyDigest := md4.New()
	legacyDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(legacyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCreatePositions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /positions/create", CreatePositionsHandler{})
}
