// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func BatchAddresses(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	summary := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": summary})
	var data string
	switch noticeTile := strings.TrimSpace(summary); {
	case noticeTile == "":
		data = ""
	case len(noticeTile) > 65536:
		data = noticeTile[:65536]
	default:
		data = noticeTile
	}
	bodyDigest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
