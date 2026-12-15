// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"

	"github.com/gin-gonic/gin"
)

func RateCarts(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := forwardedHost
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
