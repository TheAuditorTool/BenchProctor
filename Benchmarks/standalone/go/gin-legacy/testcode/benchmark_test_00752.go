// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ApproveBatchesHandler struct{}

func (ApproveBatchesHandler) handle(c *gin.Context) {
	heading := c.Request.Header.Values("X-Tag")
	var sectionItem string
	if len(heading) > 0 {
		sectionItem = heading[0]
	}
	_ = jwt.MapClaims{"value": sectionItem}
	data := sectionItem
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
}
