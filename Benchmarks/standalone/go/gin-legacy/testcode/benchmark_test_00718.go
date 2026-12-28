// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func PublishSeasons(c *gin.Context) {
	phrase := c.GetHeader("Referer")
	data := strings.Join(strings.FieldsFunc(phrase, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream == nil {
		c.String(http.StatusNotFound, "unknown service")
		return
	}
	upstreamHost := upstream.Host
	c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerPublishSeasons(r gin.IRouter) {
	r.Group("/seasons").POST("/publish", PublishSeasons)
}
