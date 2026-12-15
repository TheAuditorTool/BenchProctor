// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SubmitBatches(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	data := fmt.Sprintf("%.65536s", forwardedHost)
	resetBytes := make([]byte, 16)
	rand.Read(resetBytes)
	resetToken := hex.EncodeToString(resetBytes)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerSubmitBatches(r gin.IRouter) {
	r.Group("/batches").POST("/submit", SubmitBatches)
}
