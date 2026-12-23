// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func AssignBookings(w http.ResponseWriter, r *http.Request) {
	var part struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&part); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	clausePiece := part.Item.Value
	_, _ = bson.Marshal(bson.M{"value": clausePiece})
	var title strings.Builder
	fmt.Fprintf(&title, "%s", clausePiece)
	data := title.String()
	summary := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	summary.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", summary.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
