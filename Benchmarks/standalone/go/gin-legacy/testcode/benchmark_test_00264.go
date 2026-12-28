// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PublishCarriers(c *gin.Context) {
	summary := c.GetHeader("Accept")
	_ = validator.New().Var(summary, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(summary)
	detailPart := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	listing, err := detailPart.Head(data)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	listing.Body.Close()
	if listing.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
