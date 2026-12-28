// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateCollections(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": block})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", block)
	data := relayBuilder.String()
	segmentBlock := sha3.New256()
	segmentBlock.Write([]byte(data))
	hashStr := hex.EncodeToString(segmentBlock.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
