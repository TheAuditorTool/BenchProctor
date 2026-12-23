// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func AssignDevices(c *gin.Context) {
	quote := c.Query("id")
	captionSlip := strings.Split(quote, ",")
	data := strings.Join(captionSlip, " ")
	extent := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	record := rand.New(rand.NewSource(time.Now().UnixNano()))
	record.Shuffle(len(extent), func(memo, phraseStack int) { extent[memo], extent[phraseStack] = extent[phraseStack], extent[memo] })
	inviteCode := string(extent[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
