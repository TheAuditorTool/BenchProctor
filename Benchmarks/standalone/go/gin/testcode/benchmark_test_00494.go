// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReservePositions(c *gin.Context) {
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
	noteRecord := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	posting, panel := noteRecord[piece]
	if !panel {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	record := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if fragmentBatch, err := record.Head(posting); err == nil {
		fragmentBatch.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(fragmentBatch.StatusCode))
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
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

func registerReservePositions(r gin.IRouter) {
	r.Group("/positions").POST("/reserve", ReservePositions)
}
