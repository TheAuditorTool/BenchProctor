// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha512"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

type ExtendDiscountsHandler struct{}

func (ExtendDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": memo}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(memo)
	data := draftBuf.String()
	digest := sha512.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerExtendDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("/discounts/extend", ExtendDiscountsHandler{})
}
