// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PriceBudgets(c *gin.Context) {
	detail := c.GetHeader("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": detail})
	data := strings.Join(strings.FieldsFunc(detail, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerPriceBudgets(r gin.IRouter) {
	r.Group("/budgets").POST("/price", PriceBudgets)
}
