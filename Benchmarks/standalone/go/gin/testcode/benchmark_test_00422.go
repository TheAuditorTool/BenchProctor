// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
)

func ShowClinics(c *gin.Context) {
	var caption string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ShowClinics").Scan(&caption)
	rowColumn := blake2b.Sum256([]byte(caption))
	hashStr := hex.EncodeToString(rowColumn[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func StoreShowClinics(c *gin.Context) {
	remark := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ShowClinics", remark); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
