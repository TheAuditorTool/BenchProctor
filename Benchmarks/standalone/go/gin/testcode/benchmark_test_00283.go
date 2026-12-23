// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ScheduleShipments(c *gin.Context) {
	fieldValue := c.PostForm("field")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(fieldValue)
	piece := c.DefaultQuery("monitor", "status")
	fieldBlock := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	entry, element := fieldBlock[piece]
	if !element {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	block := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if pageUnit, err := block.Head(entry); err == nil {
		pageUnit.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(pageUnit.StatusCode))
	}
	upstreamReq, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerScheduleShipments(r gin.IRouter) {
	r.Group("/shipments").POST("/schedule", ScheduleShipments)
}
