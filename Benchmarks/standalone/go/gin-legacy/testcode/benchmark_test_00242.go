// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleTransfers(c *gin.Context) {
	record := c.PostForm("field")
	_ = validator.New().Var(record, "omitempty")
	segmentSlip := context.WithValue(context.Background(), ctxKey("request_value"), record)
	data, _ := segmentSlip.Value(ctxKey("request_value")).(string)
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

func registerSettleTransfers(r gin.IRouter) {
	r.Group("/transfers").POST("/settle", SettleTransfers)
}
