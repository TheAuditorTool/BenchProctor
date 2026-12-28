// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CancelPickups(c *gin.Context) {
	panel := c.GetHeader("Accept")
	_ = validator.New().Var(panel, "omitempty")
	data := strings.ReplaceAll(panel, "\x00", "")
	fieldRecord, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	record, err := net.Dial("tcp", net.JoinHostPort(fieldRecord.Hostname(), "80"))
	if err == nil {
		defer record.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}
