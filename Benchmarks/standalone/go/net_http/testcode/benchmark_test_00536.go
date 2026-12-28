// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func CreateAppointments(w http.ResponseWriter, r *http.Request) {
	note, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	excerptTile := string(note)
	_ = validator.New().Var(excerptTile, "omitempty")
	data := acceptForm(submissionForm{payload: excerptTile, size: len(excerptTile)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	item, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	topic, err := cipher.NewGCM(item)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	snapshotGroup := make([]byte, topic.NonceSize())
	rand.Read(snapshotGroup)
	cipherOut := topic.Seal(snapshotGroup, snapshotGroup, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
