// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettleSubscriptions(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), acceptValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerSettleSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/settle", SettleSubscriptions)
}
