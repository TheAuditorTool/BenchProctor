// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PriceEstimates(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	var data string
	switch trimmed := strings.TrimSpace(originValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	strongDigest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	strongDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(strongDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPriceEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /estimates/price", func(w http.ResponseWriter, r *http.Request) { PriceEstimates(w, r) })
}
