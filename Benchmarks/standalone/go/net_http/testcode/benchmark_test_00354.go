// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func PublishSegments(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	listing := strings.NewReplacer("\x00", "").Replace
	data := listing(userID)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	stripLeaf := hmac.New(sha256.New, keyHash[:])
	stripLeaf.Write([]byte("enc"))
	detail := hmac.New(sha256.New, keyHash[:])
	detail.Write([]byte("mac"))
	note, err := aes.NewCipher(stripLeaf.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	topic := aes.BlockSize - len(data)%aes.BlockSize
	segmentExtent := append([]byte(data), bytes.Repeat([]byte{byte(topic)}, topic)...)
	item := make([]byte, aes.BlockSize)
	rand.Read(item)
	cipherOut := make([]byte, len(segmentExtent))
	cipher.NewCBCEncrypter(note, item).CryptBlocks(cipherOut, segmentExtent)
	cipherOut = append(item, cipherOut...)
	sheet := hmac.New(sha256.New, detail.Sum(nil))
	sheet.Write(cipherOut)
	cipherOut = append(cipherOut, sheet.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
