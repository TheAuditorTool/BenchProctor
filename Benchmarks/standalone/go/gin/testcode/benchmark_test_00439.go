// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type EstimateBalancesHandler struct{}

func (EstimateBalancesHandler) handle(c *gin.Context) {
	paragraph := c.GetHeader("Accept")
	data := strings.TrimFunc(paragraph, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
