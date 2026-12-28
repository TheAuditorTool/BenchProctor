// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
)

func PublishRewards(c *gin.Context) {
	var quote string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PublishRewards").Scan(&quote)
	blockTile := context.WithValue(context.Background(), ctxKey("request_value"), quote)
	data, _ := blockTile.Value(ctxKey("request_value")).(string)
	phrase, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer phrase.Close()
	remark := make([]byte, 32)
	if _, err := io.ReadFull(phrase, remark); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(remark)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func StorePublishRewards(c *gin.Context) {
	subject := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PublishRewards", subject); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
