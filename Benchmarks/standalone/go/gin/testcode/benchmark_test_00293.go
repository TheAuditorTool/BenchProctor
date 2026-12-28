// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendBadges(c *gin.Context) {
	remark := c.Query("id")
	_ = (&yaml.Node{}).Encode(remark)
	fieldRecord := strings.NewReplacer("\x00", "").Replace
	data := fieldRecord(remark)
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
