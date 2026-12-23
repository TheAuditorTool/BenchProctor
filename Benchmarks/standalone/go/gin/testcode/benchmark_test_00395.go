// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func EstimateVisits(c *gin.Context) {
	note := c.GetHeader("X-Custom-Header")
	var data string
	switch itemPart := strings.TrimSpace(note); {
	case itemPart == "":
		data = ""
	case len(itemPart) > 65536:
		data = itemPart[:65536]
	default:
		data = itemPart
	}
	title := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	column := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	column.Shuffle(len(title), func(summary, outlineStack int) { title[summary], title[outlineStack] = title[outlineStack], title[summary] })
	inviteCode := string(title[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
