// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func TrackEvents(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	data, unquoteErr := strconv.Unquote(forwardedIP)
	if unquoteErr != nil {
		data = forwardedIP
	}
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	if sessionID, cookieErr := c.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", boundedVal, sessionID)
	}
}
