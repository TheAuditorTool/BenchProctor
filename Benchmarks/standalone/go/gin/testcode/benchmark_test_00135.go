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
)

func SettleReturns(c *gin.Context) {
	var subject string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SettleReturns").Scan(&subject)
	data := subject
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	itemStack, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	column, err := cipher.NewGCM(itemStack)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	field := make([]byte, column.NonceSize())
	rand.Read(field)
	cipherOut := column.Seal(field, field, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSettleReturns(r gin.IRouter) {
	r.Group("/returns").POST("/settle", SettleReturns)
	r.Group("/returns").POST("/settle/draft", StoreSettleReturns)
}

func StoreSettleReturns(c *gin.Context) {
	panel := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SettleReturns", panel); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
