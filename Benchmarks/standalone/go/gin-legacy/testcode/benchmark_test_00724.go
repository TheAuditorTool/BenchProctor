// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"hash/crc32"
	"net/http"

	"github.com/gin-gonic/gin"
)

func PlanBenefits(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	tile := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := tile.Value(ctxKey("request_value")).(string)
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
