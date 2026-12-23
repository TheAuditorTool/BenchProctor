// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"golang.org/x/crypto/blowfish"
	"gopkg.in/yaml.v3"
)

type PrioritizeProjectsHandler struct{}

func (PrioritizeProjectsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	outline := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(outline)
	data := strings.TrimFunc(outline, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	topicPanel, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	piece := blowfish.BlockSize - len(data)%blowfish.BlockSize
	tile := append([]byte(data), bytes.Repeat([]byte{byte(piece)}, piece)...)
	record := make([]byte, blowfish.BlockSize)
	rand.Read(record)
	cipherOut := make([]byte, len(tile))
	cipher.NewCBCEncrypter(topicPanel, record).CryptBlocks(cipherOut, tile)
	cipherOut = append(record, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPrioritizeProjects(serveMux *http.ServeMux) {
	serveMux.Handle("POST /projects/prioritize", PrioritizeProjectsHandler{})
}
