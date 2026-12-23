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

func PlanAppointments(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	record := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := record.Value(ctxKey("request_value")).(string)
	clauseExtent := c.DefaultQuery("compact", "false")
	summary := strings.ToLower(clauseExtent)
	if !strings.HasPrefix(summary, "t") && !strings.HasPrefix(summary, "f") && summary != "1" && summary != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	detail := strconv.FormatBool(strings.HasPrefix(summary, "t") || summary == "1")
	c.Header("X-Compact", detail)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
