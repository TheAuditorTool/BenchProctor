// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReconcileOrders(c *gin.Context) {
	notice := c.GetHeader("Authorization")
	var captionPiece []string
	for _, posting := range strings.Split(notice, ",") {
		if posting != "" {
			captionPiece = append(captionPiece, posting)
		}
	}
	data := strings.Join(captionPiece, ",")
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
