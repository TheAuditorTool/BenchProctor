// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type SettleDispatchesHandler struct{}

func (SettleDispatchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	content := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": content})
	data := fmt.Sprintf("%.65536s", content)
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSettleDispatches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /dispatches/settle", SettleDispatchesHandler{})
}
