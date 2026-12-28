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
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func TallyGuests(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	noticeExtent := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(noticeExtent)
	clausePart := strings.Split(noticeExtent, ",")
	for i, piecePart := range clausePart {
		clausePart[i] = strings.TrimSpace(piecePart)
	}
	data := strings.Join(clausePart, ",")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	outlineEntry, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	noticePart := map[string]interface{}{}
	json.Unmarshal(outlineEntry, &noticePart)
	extentCard := filepath.Base(fmt.Sprint(noticePart["kid"]))
	headingSheet, err := ioutil.ReadFile("/etc/app/keys/" + extentCard + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	passageBatch, _ := pem.Decode(headingSheet)
	if passageBatch == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	columnCard, err := x509.ParsePKIXPublicKey(passageBatch.Bytes)
	subjectSlip, summarySheet := columnCard.(*rsa.PublicKey)
	if err != nil || !summarySheet {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	contentSheet, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	quoteLine := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(subjectSlip, crypto.SHA256, quoteLine[:], contentSheet); err != nil {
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

func registerTallyGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/guests/tally", func(w http.ResponseWriter, r *http.Request) { TallyGuests(w, r) })
}
