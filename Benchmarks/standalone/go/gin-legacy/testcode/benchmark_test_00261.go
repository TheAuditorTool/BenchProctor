// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type SummarizeSuppliersHandler struct{}

func (SummarizeSuppliersHandler) handle(c *gin.Context) {
	extent := c.GetHeader("X-Forwarded-Host")
	data := strings.Join(strings.FieldsFunc(extent, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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
