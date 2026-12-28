// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"time"

	"golang.org/x/crypto/chacha20"
)

type SubmitTripsHandler struct{}

func (SubmitTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var content string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SubmitTrips").Scan(&content)
	elementUnit := context.WithValue(context.Background(), ctxKey("request_value"), content)
	data, _ := elementUnit.Value(ctxKey("request_value")).(string)
	var snapshot [32]byte
	if _, err := cryptorand.Read(snapshot[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outline, err := chacha20.NewUnauthenticatedCipher(snapshot[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	clauseColumn := make([]byte, 32)
	outline.XORKeyStream(clauseColumn, clauseColumn)
	resetToken := hex.EncodeToString(clauseColumn)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerSubmitTrips(serveMux *http.ServeMux) {
	serveMux.Handle("/trips/submit", SubmitTripsHandler{})
	serveMux.Handle("/trips/submit/draft", StoreSubmitTripsHandler{})
}

type StoreSubmitTripsHandler struct{}

func (StoreSubmitTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	contentItem := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SubmitTrips", contentItem); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
