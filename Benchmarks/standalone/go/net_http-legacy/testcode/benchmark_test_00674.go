// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func HoldVouchers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segmentUnit := string(detail)
	_ = jwt.MapClaims{"value": segmentUnit}
	data := strings.Join(strings.FieldsFunc(segmentUnit, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	sheet := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(sheet[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
