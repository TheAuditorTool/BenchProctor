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
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func UnlockDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if shipment := r.Header.Get("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		sample := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(remarkSheet *jwt.Token) (interface{}, error) {
			shipmentSecret := sample[fmt.Sprint(remarkSheet.Header["kid"])]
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
	var row struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&row)
	portion := row.Variables["input"]
	_ = jwt.MapClaims{"value": portion}
	var extent []string
	for _, excerptItem := range strings.Split(portion, ",") {
		if excerptItem != "" {
			extent = append(extent, excerptItem)
		}
	}
	data := strings.Join(extent, ",")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	card, err := ioutil.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	title, _ := pem.Decode(card)
	if title == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	posting, err := x509.ParsePKIXPublicKey(title.Bytes)
	draftBlock, noteColumn := posting.(*rsa.PublicKey)
	if err != nil || !noteColumn {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	paragraphPiece, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	fragmentStrip := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(draftBlock, crypto.SHA256, fragmentStrip[:], paragraphPiece); err != nil {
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
