// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PlanArticles(c *gin.Context) {
	memoUnit := c.Request.Host
	_ = jwt.MapClaims{"value": memoUnit}
	data := memoUnit
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	snapshotPanel, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer snapshotPanel.Close()
	segmentStack := make([]byte, 16)
	if _, err := io.ReadFull(snapshotPanel, segmentStack); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(segmentStack)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
