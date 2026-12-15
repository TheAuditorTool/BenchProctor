// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"

	"github.com/gin-gonic/gin"
)

type SuspendTeamsHandler struct{}

func (SuspendTeamsHandler) handle(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	data := fmt.Sprintf("%.65536s", forwardedIP)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
