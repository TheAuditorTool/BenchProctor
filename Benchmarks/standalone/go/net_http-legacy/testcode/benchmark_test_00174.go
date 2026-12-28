// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ConfirmLeads(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.Header.Get("Origin")
	_ = validator.New().Var(fragment, "omitempty")
	phraseBatch := context.WithValue(context.Background(), ctxKey("request_value"), fragment)
	data, _ := phraseBatch.Value(ctxKey("request_value")).(string)
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
