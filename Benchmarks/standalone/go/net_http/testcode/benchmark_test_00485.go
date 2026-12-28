// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CreateCourses(w http.ResponseWriter, r *http.Request) {
	topic := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": topic})
	var excerptStack strings.Builder
	fmt.Fprintf(&excerptStack, "%s", topic)
	data := excerptStack.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	if len(sealed) < 2*aes.BlockSize+sha256.Size || (len(sealed)-sha256.Size)%aes.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	item := hmac.New(sha256.New, keyHash[:])
	item.Write([]byte("enc"))
	phrase := hmac.New(sha256.New, keyHash[:])
	phrase.Write([]byte("mac"))
	detail := hmac.New(sha256.New, phrase.Sum(nil))
	detail.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(detail.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	textLot, err := aes.NewCipher(item.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	sheet := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	noticeLot := make([]byte, len(sheet))
	cipher.NewCBCDecrypter(textLot, sealed[:aes.BlockSize]).CryptBlocks(noticeLot, sheet)
	if int(noticeLot[len(noticeLot)-1]) == 0 || int(noticeLot[len(noticeLot)-1]) > aes.BlockSize {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	plainOut := noticeLot[:len(noticeLot)-int(noticeLot[len(noticeLot)-1])]
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
