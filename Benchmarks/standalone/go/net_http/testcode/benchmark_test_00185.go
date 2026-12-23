// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ApproveDispatchesHandler struct{}

func (ApproveDispatchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": record})
	var chunkPage []string
	for _, piece := range strings.Split(record, ",") {
		if piece != "" {
			chunkPage = append(chunkPage, piece)
		}
	}
	data := strings.Join(chunkPage, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slot, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listing := make([]byte, des.BlockSize)
	rand.Read(listing)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(slot, listing).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(listing, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerApproveDispatches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /dispatches/approve", ApproveDispatchesHandler{})
}
