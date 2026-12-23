// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	_ "golang.org/x/crypto/sha3"
)

type DuplicateBalancesHandler struct{}

func (DuplicateBalancesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.FormValue("field")
	_ = jwt.MapClaims{"value": chunk}
	data, _ := strings.CutPrefix(chunk, "\ufeff")
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerDuplicateBalances(serveMux *http.ServeMux) {
	serveMux.Handle("/balances/duplicate", DuplicateBalancesHandler{})
}
