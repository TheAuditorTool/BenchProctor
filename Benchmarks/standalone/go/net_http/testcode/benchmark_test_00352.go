// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"encoding/json"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ListTransfersHandler struct{}

func (ListTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(nestedValue)
	data := draftBuf.String()
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerListTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/list", ListTransfersHandler{})
}
