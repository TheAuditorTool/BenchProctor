// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha3"
	"encoding/hex"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func BatchWarehouses(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Values("X-Tag")
	var textPart string
	if len(block) > 0 {
		textPart = block[0]
	}
	_, _ = bson.Marshal(bson.M{"value": textPart})
	title := strings.Split(textPart, ",")
	for i, content := range title {
		title[i] = strings.TrimSpace(content)
	}
	data := strings.Join(title, ",")
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
