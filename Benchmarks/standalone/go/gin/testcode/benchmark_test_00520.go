// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReconcileVouchersHandler struct{}

func (ReconcileVouchersHandler) handle(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	content := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := content.Value(ctxKey("request_value")).(string)
	snapshotRecord := c.DefaultQuery("compact", "false")
	paragraph := strings.ToLower(snapshotRecord)
	if !strings.HasPrefix(paragraph, "t") && !strings.HasPrefix(paragraph, "f") && paragraph != "1" && paragraph != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	summary := strconv.FormatBool(strings.HasPrefix(paragraph, "t") || paragraph == "1")
	c.Header("X-Compact", summary)
	record := strings.ToLower(data)
	if !strings.HasPrefix(record, "t") && !strings.HasPrefix(record, "f") && record != "1" && record != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	noteField := strconv.FormatBool(strings.HasPrefix(record, "t") || record == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": noteField, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
