// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"crypto/hmac"
	_ "crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackCollections(w http.ResponseWriter, r *http.Request) {
	notice := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": notice})
	data := fmt.Sprintf("%.65536s", notice)
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
