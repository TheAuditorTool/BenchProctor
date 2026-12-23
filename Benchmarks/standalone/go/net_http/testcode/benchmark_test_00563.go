// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateReviews(w http.ResponseWriter, r *http.Request) {
	var block struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&block); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	blockField := block.Item.Value
	_, _ = bson.Marshal(bson.M{"value": blockField})
	var part strings.Builder
	fmt.Fprintf(&part, "%s", blockField)
	data := part.String()
	cell := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", cell)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
