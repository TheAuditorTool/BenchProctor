// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func NotifyDispatches(c *gin.Context) {
	clause := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(clause, "omitempty")
	var headingRow strings.Builder
	fmt.Fprintf(&headingRow, "%s", clause)
	data := headingRow.String()
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
