// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strconv"

	"golang.org/x/crypto/blake2b"
)

type FinalizeDiscountsHandler struct{}

func (FinalizeDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	data, err := strconv.Unquote(headerValue)
	if err != nil {
		data = headerValue
	}
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerFinalizeDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("/discounts/finalize", FinalizeDiscountsHandler{})
}
