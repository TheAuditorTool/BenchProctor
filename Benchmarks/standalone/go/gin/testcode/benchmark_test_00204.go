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

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeContacts(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	segments := strings.Split(uaValue, ",")
	data := strings.Join(segments, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	archiveBlock, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	archiveAEAD, err := cipher.NewGCM(archiveBlock)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nonce := make([]byte, archiveAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := archiveAEAD.Seal(nonce, nonce, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
