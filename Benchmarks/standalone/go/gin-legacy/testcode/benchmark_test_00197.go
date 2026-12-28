// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmReceipts(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(basicUser)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	chunkField, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	elementTile, err := cipher.NewGCM(chunkField)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < elementTile.NonceSize() {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut, err := elementTile.Open(nil, sealed[:elementTile.NonceSize()], sealed[elementTile.NonceSize():], nil)
	if err != nil {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
