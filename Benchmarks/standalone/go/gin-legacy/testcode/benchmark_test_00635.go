// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReopenBookings(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	var data string
	switch trimmed := strings.TrimSpace(uaValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		recipientCount++
	}
	if recipientCount > maxRecipients {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint8{"queued": recipientCount})
}

func registerReopenBookings(r gin.IRouter) {
	r.Group("/bookings").POST("/reopen", ReopenBookings)
}
