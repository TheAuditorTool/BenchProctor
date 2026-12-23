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

func LockInspections(w http.ResponseWriter, r *http.Request) {
	block := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": block})
	bodyDigest := sha256.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(block)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
