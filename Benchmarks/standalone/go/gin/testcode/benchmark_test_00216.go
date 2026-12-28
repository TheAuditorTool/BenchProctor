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
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackBadges(c *gin.Context) {
	paragraph := c.Request.Header.Values("X-Tag")
	var portionField string
	if len(paragraph) > 0 {
		portionField = paragraph[0]
	}
	_, _ = bson.Marshal(bson.M{"value": portionField})
	data := strings.ReplaceAll(portionField, "\x00", "")
	element := make([]byte, 32)
	rand.Read(element)
	resetToken := hex.EncodeToString(element)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
