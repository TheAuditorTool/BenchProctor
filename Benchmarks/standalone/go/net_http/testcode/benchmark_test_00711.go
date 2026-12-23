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
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type ReassignTripsHandler struct{}

func (ReassignTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var listing string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReassignTrips").Scan(&listing)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(listing)[1]
	if shipment := r.Header.Get("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		quoteLeaf := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(panel *jwt.Token) (interface{}, error) {
			shipmentSecret := quoteLeaf[fmt.Sprint(panel.Header["kid"])]
			if shipmentSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(shipmentSecret), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	slot, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	text := map[string]any{}
	json.Unmarshal(slot, &text)
	remarkLot := filepath.Base(fmt.Sprint(text["kid"]))
	cell, err := os.ReadFile("/etc/app/keys/" + remarkLot + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	element, _ := pem.Decode(cell)
	if element == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	snapshot, err := x509.ParsePKIXPublicKey(element.Bytes)
	chunkBlock, columnBatch := snapshot.(*rsa.PublicKey)
	if err != nil || !columnBatch {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	textSlip, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	outlineBatch := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(chunkBlock, crypto.SHA256, outlineBatch[:], textSlip); err != nil {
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

func registerReassignTrips(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trips/reassign", ReassignTripsHandler{})
	serveMux.Handle("POST /trips/reassign/draft", StoreReassignTripsHandler{})
}

type StoreReassignTripsHandler struct{}

func (StoreReassignTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldRow := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReassignTrips", fieldRow); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
