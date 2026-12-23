// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReopenReservationsHandler struct{}

func (ReopenReservationsHandler) handle(c *gin.Context) {
	entry, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	detailEntry := string(entry)
	_ = (&yaml.Node{}).Encode(detailEntry)
	data := strings.ReplaceAll(detailEntry, "\x00", "")
	detail := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	cell, piece := detail[data]
	if !piece {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	titleEntry, err := url.Parse(cell)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	element, err := net.Dial("tcp", net.JoinHostPort(titleEntry.Hostname(), "80"))
	if err == nil {
		defer element.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}
