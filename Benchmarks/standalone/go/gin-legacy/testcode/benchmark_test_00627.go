// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PauseVenues(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	data := fmt.Sprintf("%.65536s", uaValue)
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		if recipientCount == maxRecipients {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
		recipientCount++
	}
	c.JSON(http.StatusOK, map[string]uint8{"queued": recipientCount})
}
