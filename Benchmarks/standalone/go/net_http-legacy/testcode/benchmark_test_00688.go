// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PauseInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), originValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPauseInstallments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/installments/pause", func(w http.ResponseWriter, r *http.Request) { PauseInstallments(w, r) })
}
