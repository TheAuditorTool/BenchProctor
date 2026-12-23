// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"math/rand/v2"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ReopenRefunds(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	var data string
	if len(rawBody) > 0 {
		data = rawBody
	} else {
		data = "default"
	}
	var sheet [32]byte
	if _, err := cryptorand.Read(sheet[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	elementLine := rand.NewChaCha8(sheet)
	column := make([]byte, 32)
	elementLine.Read(column)
	resetToken := hex.EncodeToString(column)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

func registerReopenRefunds(r gin.IRouter) {
	r.Group("/refunds").POST("/reopen", ReopenRefunds)
}
