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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReservePlans(c *gin.Context) {
	column := c.GetHeader("Accept")
	_ = validator.New().Var(column, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remarkLeaf, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page, err := cipher.NewGCM(remarkLeaf)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	panel := make([]byte, page.NonceSize())
	rand.Read(panel)
	cipherOut := page.Seal(panel, panel, []byte(column), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerReservePlans(r gin.IRouter) {
	r.Group("/plans").POST("/reserve", ReservePlans)
}
