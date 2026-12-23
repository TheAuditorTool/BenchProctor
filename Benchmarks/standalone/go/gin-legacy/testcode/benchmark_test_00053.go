// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ReserveTripsHandler struct{}

func (ReserveTripsHandler) handle(c *gin.Context) {
	item := c.GetHeader("Authorization")
	var partLeaf []string
	for _, posting := range strings.Split(item, ",") {
		if posting != "" {
			partLeaf = append(partLeaf, posting)
		}
	}
	data := strings.Join(partLeaf, ",")
	caption := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	fragment, quoteTile := caption[data]
	if !quoteTile {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(fragment)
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
