// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func ReopenBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": portion}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(portion)
	data := draftBuf.String()
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
