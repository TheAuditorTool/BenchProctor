// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/md5"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func PublishVouchers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var posting struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&posting); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	clausePart := posting.Item.Value
	_ = jwt.MapClaims{"value": clausePart}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(clausePart)
	data := draftBuf.String()
	sample := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", sample)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
