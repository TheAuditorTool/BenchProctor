// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CreateBadges(c *gin.Context) {
	card := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(card, "omitempty")
	partField := strings.Split(card, ",")
	for i, field := range partField {
		partField[i] = strings.TrimSpace(field)
	}
	data := strings.Join(partField, ",")
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
