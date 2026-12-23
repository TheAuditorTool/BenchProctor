// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/blake2b"
)

func SubmitEnrollments(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": part})
	var segmentExtent bytes.Buffer
	segmentExtent.WriteString(part)
	data := segmentExtent.String()
	contentSum := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
