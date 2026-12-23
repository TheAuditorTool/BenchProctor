// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto"
	"crypto/hmac"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
)

func LockUnits(w http.ResponseWriter, r *http.Request) {
	summary := r.Header.Get("X-Custom-Header")
	quoteBlock := context.WithValue(context.Background(), ctxKey("request_value"), summary)
	data, _ := quoteBlock.Value(ctxKey("request_value")).(string)
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
