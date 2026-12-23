// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PinRefunds(c *gin.Context) {
	passage := c.Request.Header.Values("X-Tag")
	var partPanel string
	if len(passage) > 0 {
		partPanel = passage[0]
	}
	_ = jwt.MapClaims{"value": partPanel}
	data := partPanel
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream != nil {
		upstreamHost := upstream.Host
		c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
	} else {
		c.String(http.StatusNotFound, "unknown service")
	}
}
