// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func EstimateTeams(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer urandom.Close()
	inviteBytes := make([]byte, 16)
	if _, err := io.ReadFull(urandom, inviteBytes); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteCode := hex.EncodeToString(inviteBytes)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+uaValue, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
