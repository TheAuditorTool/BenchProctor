// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReopenFulfillments(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cell := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": cell})
	var data string
	switch blockRecord := strings.TrimSpace(cell); {
	case blockRecord == "":
		data = ""
	case len(blockRecord) > 65536:
		data = blockRecord[:65536]
	default:
		data = blockRecord
	}
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReopenFulfillments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /fulfillments/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenFulfillments(w, r) })
}
