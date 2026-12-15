// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func ConfirmDrivers(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ConfirmDrivers").Scan(&storedValue)
	data := fmt.Sprintf("%.65536s", storedValue)
	digest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmDrivers(r gin.IRouter) {
	r.Group("/drivers").POST("/confirm", ConfirmDrivers)
	r.Group("/drivers").POST("/confirm/draft", StoreConfirmDrivers)
}

func StoreConfirmDrivers(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ConfirmDrivers", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
