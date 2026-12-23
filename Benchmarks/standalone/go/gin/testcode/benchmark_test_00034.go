// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ListPlans(c *gin.Context) {
	note := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": note})
	var portionSheet [32]byte
	if _, err := cryptorand.Read(portionSheet[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	title := rand.NewChaCha8(portionSheet)
	sheet := make([]byte, 32)
	title.Read(sheet)
	resetToken := hex.EncodeToString(sheet)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+note, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

func registerListPlans(r gin.IRouter) {
	r.Group("/plans").POST("/list", ListPlans)
}
