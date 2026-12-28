// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SummarizeTrainings(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	columnStack := strings.Split(headerValue, ",")
	data := strings.Join(columnStack, " ")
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
