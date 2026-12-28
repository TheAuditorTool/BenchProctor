// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankAssets(w http.ResponseWriter, r *http.Request) {
	notice, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	stripExtent := string(notice)
	_, _ = bson.Marshal(bson.M{"value": stripExtent})
	data := strings.TrimFunc(stripExtent, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bodyDigest := sha256.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
