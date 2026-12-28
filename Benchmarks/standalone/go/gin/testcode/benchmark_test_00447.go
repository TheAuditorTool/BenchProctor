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

func DetailPrograms(c *gin.Context) {
	detail := c.GetHeader("Accept")
	_ = validator.New().Var(detail, "omitempty")
	data := strings.ReplaceAll(detail, "\x00", "")
	pageBlock := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	panel, block := pageBlock[data]
	if !block {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	recordPart, err := url.Parse(panel)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	extentSlip, err := net.Dial("tcp", net.JoinHostPort(recordPart.Hostname(), "80"))
	if err == nil {
		defer extentSlip.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}
