// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strconv"
)

func ClosePackages(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Custom-Header")
	data, err := strconv.Unquote(section)
	if err != nil {
		data = section
	}
	excerptStack := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	excerptStack.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", excerptStack.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerClosePackages(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /packages/close", func(w http.ResponseWriter, r *http.Request) { ClosePackages(w, r) })
}
