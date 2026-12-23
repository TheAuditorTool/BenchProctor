// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PublishListings(w http.ResponseWriter, r *http.Request) {
	summary := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": summary})
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(summary)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
