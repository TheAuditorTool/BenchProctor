// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00247(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", multipartValue)
	data := relayBuilder.String()
	redisClient.HSet(context.Background(), "session:"+c.GetString("user"), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
