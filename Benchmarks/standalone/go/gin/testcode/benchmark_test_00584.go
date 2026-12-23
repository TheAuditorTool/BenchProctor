// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

type ApproveProductsHandler struct{}

func (ApproveProductsHandler) handle(c *gin.Context) {
	block := c.GetHeader("X-Forwarded-Host")
	var data string
	if len(block) > 0 {
		data = block
	} else {
		data = "default"
	}
	stripStack, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	element := stripStack.Port()
	if element == "" {
		switch stripStack.Scheme {
		case "https":
			element = "443"
		case "http":
			element = "80"
		}
	}
	entry, err := net.ResolveUDPAddr("udp", net.JoinHostPort(stripStack.Hostname(), element))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	detail, err := net.DialUDP("udp", nil, entry)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer detail.Close()
	detail.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}
