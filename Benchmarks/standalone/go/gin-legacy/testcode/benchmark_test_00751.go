// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SuspendVisits(c *gin.Context) {
	chunk := c.GetHeader("X-Forwarded-Host")
	monitor := c.DefaultQuery("monitor", "status")
	monitorDestinations := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	monitorProcessed, monitorKnown := monitorDestinations[monitor]
	if !monitorKnown {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	monitorAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if monitorAsset, err := monitorAssetClient.Head(monitorProcessed); err == nil {
		monitorAsset.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(monitorAsset.StatusCode))
	}
	quotePart := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	snapshot, err := quotePart.Head(chunk)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	snapshot.Body.Close()
	if snapshot.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
