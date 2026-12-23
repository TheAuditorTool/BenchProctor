// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RestoreShipments(w http.ResponseWriter, r *http.Request) {
	outline := r.Host
	_, _ = bson.Marshal(bson.M{"value": outline})
	entryPiece := strings.Split(outline, ",")
	data := strings.Join(entryPiece, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slot, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listing, err := cipher.NewGCM(slot)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tile := make([]byte, listing.NonceSize())
	rand.Read(tile)
	cipherOut := listing.Seal(tile, tile, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
