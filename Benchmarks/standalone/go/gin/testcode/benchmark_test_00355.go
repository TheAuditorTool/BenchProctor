// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func AssignCampaigns(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	splitFields := strings.Split(refererValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
