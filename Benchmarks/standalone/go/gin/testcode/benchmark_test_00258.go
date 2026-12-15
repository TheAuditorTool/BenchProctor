// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func NotifyPositions(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:NotifyPositions").Scan(&storedValue)
	var data string
	if len(storedValue) > 0 {
		data = storedValue
	} else {
		data = "default"
	}
	mac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	mac.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", mac.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func StoreNotifyPositions(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:NotifyPositions", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
