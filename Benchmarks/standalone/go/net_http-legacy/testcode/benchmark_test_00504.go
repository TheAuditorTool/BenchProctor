// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/sha3"
)

func SubmitBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), fieldValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSubmitBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/branches/submit", func(w http.ResponseWriter, r *http.Request) { SubmitBranches(w, r) })
}
