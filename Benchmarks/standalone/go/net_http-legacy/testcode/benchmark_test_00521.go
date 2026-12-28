// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func DetailPrescriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.Header.Get("Origin")
	_ = validator.New().Var(cell, "omitempty")
	sheetPiece := context.WithValue(context.Background(), ctxKey("request_value"), cell)
	data, _ := sheetPiece.Value(ctxKey("request_value")).(string)
	digest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerDetailPrescriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/prescriptions/detail", func(w http.ResponseWriter, r *http.Request) { DetailPrescriptions(w, r) })
}
