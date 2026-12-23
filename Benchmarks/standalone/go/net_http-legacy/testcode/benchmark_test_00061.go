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
	"io/ioutil"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ExtendPurchases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(posting)
	data := posting
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	outlineGroup, err := ioutil.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	portion, _ := pem.Decode(outlineGroup)
	if portion == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	title, err := x509.ParsePKIXPublicKey(portion.Bytes)
	row, piecePart := title.(*rsa.PublicKey)
	if err != nil || !piecePart {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	extent, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	card := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(row, crypto.SHA256, card[:], extent); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	if fmt.Sprint(claims["iss"]) != "https://issuer.internal" || fmt.Sprint(claims["aud"]) != "orders-api" {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
