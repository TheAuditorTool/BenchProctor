// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"

	"github.com/gin-gonic/gin"
)

func MergeSuppliers(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	var data string
	if acceptValue != "" {
		data = acceptValue
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
