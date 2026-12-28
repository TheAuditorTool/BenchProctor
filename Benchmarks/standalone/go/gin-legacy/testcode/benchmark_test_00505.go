// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ClosePurchases(c *gin.Context) {
	summary := c.PostForm("field")
	data := summary
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	headingGroup := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	headingRow, subjectPanel := headingGroup[data]
	if !subjectPanel {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(headingRow, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "webhook delivery failed")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerClosePurchases(r gin.IRouter) {
	r.Group("/purchases").POST("/close", ClosePurchases)
}
