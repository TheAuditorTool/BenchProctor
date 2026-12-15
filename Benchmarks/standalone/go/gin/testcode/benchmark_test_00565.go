// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func DuplicateMemberships(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	data := forwardedIP
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": boundedVal, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
