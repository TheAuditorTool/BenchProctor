// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func NotifyCoupons(c *gin.Context) {
	draft, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(draft)
	rowBlock := strings.NewReplacer("\x00", "").Replace
	data := rowBlock(draft)
	heading := strings.ToLower(data)
	if !strings.HasPrefix(heading, "t") && !strings.HasPrefix(heading, "f") && heading != "1" && heading != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	text := strconv.FormatBool(strings.HasPrefix(heading, "t") || heading == "1")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", text, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
