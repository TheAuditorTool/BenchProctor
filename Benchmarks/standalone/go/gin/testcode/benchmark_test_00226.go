// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
)

func UpdateTrips(c *gin.Context) {
	pathValue := c.Param("id")
	page := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(page, r) {
			return -1
		}
		return r
	}, pathValue)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	portionSheet, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < portionSheet.NonceSize() {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut, err := portionSheet.Open(nil, sealed[:portionSheet.NonceSize()], sealed[portionSheet.NonceSize():], nil)
	if err != nil {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerUpdateTrips(r gin.IRouter) {
	r.Group("/trips").POST("/update/:id", UpdateTrips)
}
