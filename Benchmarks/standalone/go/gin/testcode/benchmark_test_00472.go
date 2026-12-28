// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldBalances(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": headerValue})
	var data string
	if len(headerValue) > 0 {
		data = headerValue
	} else {
		data = "default"
	}
	piece := c.GetHeader("X-Monitor")
	if piece == "" {
		piece = "status"
	}
	remarkPanel := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	panel, record := remarkPanel[piece]
	if !record {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	section := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if stripRow, err := section.Head(panel); err == nil {
		stripRow.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(stripRow.StatusCode))
	}
	summaryPage := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	panelLine, blockPiece := summaryPage[data]
	if !blockPiece {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(panelLine)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
