// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CloseBranches(c *gin.Context) {
	var quote struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&quote); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	columnField := quote.Item.Value
	_ = jwt.MapClaims{"value": columnField}
	remark := strings.Split(columnField, ",")
	data := strings.Join(remark, " ")
	strip := make([]byte, 16)
	rand.Read(strip)
	resetToken := hex.EncodeToString(strip)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerCloseBranches(r gin.IRouter) {
	r.Group("/branches").POST("/close", CloseBranches)
}
