// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20"
)

func AssignWishlists(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(basicUser)
	data := draftBuf.String()
	var tokenBytesKey [32]byte
	if _, err := cryptorand.Read(tokenBytesKey[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	tokenBytesStream, err := chacha20.NewUnauthenticatedCipher(tokenBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	tokenBytes := make([]byte, 16)
	tokenBytesStream.XORKeyStream(tokenBytes, tokenBytes)
	apiToken := hex.EncodeToString(tokenBytes)
	clientSuffix := make([]byte, 6)
	if _, err := cryptorand.Read(clientSuffix); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	apiClient := "client-" + hex.EncodeToString(clientSuffix)
	apiTokenDigest := sha256.Sum256([]byte(apiToken))
	if _, err := DB.Exec("INSERT INTO api_keys (key_hash, owner) VALUES ($1, $2)", hex.EncodeToString(apiTokenDigest[:]), apiClient); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken})
}
