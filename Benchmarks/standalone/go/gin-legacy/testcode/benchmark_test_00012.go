// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
)

func UpdateGrants(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := acceptForm(submissionForm{payload: forwardedHost, size: len(forwardedHost)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	streamAEAD, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nonce := make([]byte, streamAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := streamAEAD.Seal(nonce, nonce, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
