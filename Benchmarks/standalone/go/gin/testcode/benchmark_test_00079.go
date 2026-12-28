// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PinPrices(c *gin.Context) {
	panel := c.PostForm("field")
	remarkBlock := strings.Split(panel, ",")
	for i, posting := range remarkBlock {
		remarkBlock[i] = strings.TrimSpace(posting)
	}
	data := strings.Join(remarkBlock, ",")
	piece := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	extentLot, panelPage := piece[data]
	if !panelPage {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(extentLot)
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
