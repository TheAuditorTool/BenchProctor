// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TallyDiscounts(c *gin.Context) {
	portion := c.Request.Host
	_, _ = bson.Marshal(bson.M{"value": portion})
	var data string
	switch partStrip := strings.TrimSpace(portion); {
	case partStrip == "":
		data = ""
	case len(partStrip) > 65536:
		data = partStrip[:65536]
	default:
		data = partStrip
	}
	var sample [32]byte
	if _, err := cryptorand.Read(sample[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	field := rand.NewChaCha8(sample)
	extentLot := make([]byte, 16)
	field.Read(extentLot)
	resetToken := hex.EncodeToString(extentLot)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
