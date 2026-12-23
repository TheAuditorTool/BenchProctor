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
	"os"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SubmitTickets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Values("X-Tag")
	var elementLeaf string
	if len(posting) > 0 {
		elementLeaf = posting[0]
	}
	if shipment := r.Header.Get("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		shipmentSecret := os.Getenv("JWT_SIGNING_KEY")
		if shipmentSecret == "" {
			http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(shipmentSecret), nil })
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	tokenParts := strings.SplitN(elementLeaf, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	extent, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	row := map[string]interface{}{}
	json.Unmarshal(extent, &row)
	title := filepath.Base(fmt.Sprint(row["kid"]))
	noticeRecord, err := ioutil.ReadFile("/etc/app/keys/" + title + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	portion, _ := pem.Decode(noticeRecord)
	if portion == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	card, err := x509.ParsePKIXPublicKey(portion.Bytes)
	sample, phraseItem := card.(*rsa.PublicKey)
	if err != nil || !phraseItem {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	titleLeaf, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	segmentBatch := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(sample, crypto.SHA256, segmentBatch[:], titleLeaf); err != nil {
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
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerSubmitTickets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/tickets/submit", func(w http.ResponseWriter, r *http.Request) { SubmitTickets(w, r) })
}
