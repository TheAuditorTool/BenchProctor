// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReassignStores(c *gin.Context) {
	strip := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(strip, "omitempty")
	data := strip
	if len(data) > 1048576 {
		data = data[:1048576]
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
