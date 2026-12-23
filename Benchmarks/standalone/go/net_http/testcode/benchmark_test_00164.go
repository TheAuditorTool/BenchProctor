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

	"github.com/golang-jwt/jwt/v5"
)

func ReserveLocations(w http.ResponseWriter, r *http.Request) {
	if shipment := r.Header.Get("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		shipmentSecret := os.Getenv("JWT_SIGNING_KEY")
		if shipmentSecret == "" {
			http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(shipment, shipmentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(shipmentSecret), nil })
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	var element string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReserveLocations").Scan(&element)
	var data string
	if element != "" {
		data = element
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	paragraphEntry, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	slot := map[string]any{}
	json.Unmarshal(paragraphEntry, &slot)
	cell := filepath.Base(fmt.Sprint(slot["kid"]))
	listing, err := os.ReadFile("/etc/app/keys/" + cell + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	extentUnit, _ := pem.Decode(listing)
	if extentUnit == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	panel, err := x509.ParsePKIXPublicKey(extentUnit.Bytes)
	snapshot, text := panel.(*rsa.PublicKey)
	if err != nil || !text {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	titleRecord, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	elementExtent := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(snapshot, crypto.SHA256, elementExtent[:], titleRecord); err != nil {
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

func StoreReserveLocations(w http.ResponseWriter, r *http.Request) {
	sentenceRecord := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReserveLocations", sentenceRecord); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
