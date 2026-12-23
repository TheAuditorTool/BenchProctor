// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
)

func EstimateWarehouses(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("X-Custom-Header")
	postingStack := context.WithValue(context.Background(), ctxKey("request_value"), title)
	data, _ := postingStack.Value(ctxKey("request_value")).(string)
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
