// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileFleets(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	chunk := context.WithValue(context.Background(), ctxKey("request_value"), authHeader)
	data, _ := chunk.Value(ctxKey("request_value")).(string)
	memoPage := make([]byte, 32)
	rand.Read(memoPage)
	resetToken := hex.EncodeToString(memoPage)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}
