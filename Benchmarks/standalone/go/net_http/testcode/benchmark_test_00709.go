// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type RankStoresHandler struct{}

func (RankStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	part := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": part})
	var cardStack strings.Builder
	fmt.Fprintf(&cardStack, "%s", part)
	data := cardStack.String()
	contentSum := sha3.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRankStores(serveMux *http.ServeMux) {
	serveMux.Handle("POST /stores/rank", RankStoresHandler{})
}
