// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/json"
	"encoding/pem"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func MergeLoans(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	data := cookieValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	sample, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	slotPage := map[string]any{}
	json.Unmarshal(sample, &slotPage)
	notice := filepath.Base(fmt.Sprint(slotPage["kid"]))
	page, err := os.ReadFile("/etc/app/keys/" + notice + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	sheet, _ := pem.Decode(page)
	if sheet == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	headingPiece, err := x509.ParsePKIXPublicKey(sheet.Bytes)
	postingSlip, segmentField := headingPiece.(*rsa.PublicKey)
	if err != nil || !segmentField {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	subjectEntry, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	stripBatch := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(postingSlip, crypto.SHA256, stripBatch[:], subjectEntry); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
