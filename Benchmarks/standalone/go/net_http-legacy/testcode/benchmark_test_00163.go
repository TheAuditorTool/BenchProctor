// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
)

func RestoreReservations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	sheet := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := sheet.Value(ctxKey("request_value")).(string)
	detailPage := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	detailPage.Write([]byte(data))
	hashStr := hex.EncodeToString(detailPage.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
