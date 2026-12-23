// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func ReconcileLocations(c *gin.Context) {
	piece := c.GetHeader("X-Forwarded-Host")
	var data string
	if len(piece) > 0 {
		data = piece
	} else {
		data = "default"
	}
	chunkColumn := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	block, cell := chunkColumn[data]
	if !cell {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	element, err := url.Parse(block)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	noteField := element.Port()
	if noteField == "" {
		switch element.Scheme {
		case "https":
			noteField = "443"
		case "http":
			noteField = "80"
		}
	}
	phrase, err := net.ResolveUDPAddr("udp", net.JoinHostPort(element.Hostname(), noteField))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	entry, err := net.DialUDP("udp", nil, phrase)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer entry.Close()
	entry.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}
