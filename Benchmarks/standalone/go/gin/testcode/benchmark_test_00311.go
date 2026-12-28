// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func ReviewPickups(c *gin.Context) {
	portion := c.Param("id")
	var headingPanel bytes.Buffer
	headingPanel.WriteString(portion)
	data := headingPanel.String()
	var element [32]byte
	if _, err := cryptorand.Read(element[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	passage := rand.NewChaCha8(element)
	field := make([]byte, 32)
	passage.Read(field)
	resetToken := hex.EncodeToString(field)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerReviewPickups(r gin.IRouter) {
	r.Group("/pickups").POST("/review/:id", ReviewPickups)
}
