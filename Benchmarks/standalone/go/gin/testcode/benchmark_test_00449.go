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

type RankWishlistsHandler struct{}

func (RankWishlistsHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	segments := strings.Split(basicUser, ",")
	data := strings.Join(segments, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	streamBlock, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	streamAEAD, err := cipher.NewGCM(streamBlock)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nonce := make([]byte, streamAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := streamAEAD.Seal(nonce, nonce, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
