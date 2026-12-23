// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func UnlockInstallments(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data, err := strconv.Unquote(authHeader)
	if err != nil {
		data = authHeader
	}
	chunk := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	segmentStack := rand.New(rand.NewSource(time.Now().UnixNano()))
	segmentStack.Shuffle(len(chunk), func(posting, memo int) { chunk[posting], chunk[memo] = chunk[memo], chunk[posting] })
	inviteCode := string(chunk[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
