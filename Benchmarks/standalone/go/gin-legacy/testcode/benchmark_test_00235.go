// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func AssignPledges(c *gin.Context) {
	extent := c.GetHeader("X-Forwarded-Host")
	data := strings.Join(strings.FieldsFunc(extent, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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

func registerAssignPledges(r gin.IRouter) {
	r.Group("/pledges").POST("/assign", AssignPledges)
}
