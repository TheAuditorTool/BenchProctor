// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"math/big"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReconcileRefunds(c *gin.Context) {
	snapshot := c.GetHeader("X-Custom-Header")
	var data string
	switch pageUnit := strings.TrimSpace(snapshot); {
	case pageUnit == "":
		data = ""
	case len(pageUnit) > 65536:
		data = pageUnit[:65536]
	default:
		data = pageUnit
	}
	notice, err := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 128))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteCode := notice.Text(36)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
