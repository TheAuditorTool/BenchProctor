// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
)

func TrackPurchases(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TrackPurchases").Scan(&storedValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), storedValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	streamBlock, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	streamAEAD, err := cipher.NewGCM(streamBlock)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nonce := make([]byte, streamAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := streamAEAD.Seal(nonce, nonce, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTrackPurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /purchases/track", func(w http.ResponseWriter, r *http.Request) { TrackPurchases(w, r) })
	serveMux.HandleFunc("POST /purchases/track/draft", func(w http.ResponseWriter, r *http.Request) { StoreTrackPurchases(w, r) })
}

func StoreTrackPurchases(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TrackPurchases", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
