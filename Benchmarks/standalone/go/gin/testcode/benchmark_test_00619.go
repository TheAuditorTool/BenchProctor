// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReopenReturns(c *gin.Context) {
	cell := c.Param("id")
	_ = (&yaml.Node{}).Encode(cell)
	topicLot := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	piece, detail := topicLot[cell]
	if !detail {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	phrase := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	postingUnit, err := phrase.Post(piece, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	postingUnit.Body.Close()
	if postingUnit.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "webhook delivery failed")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
