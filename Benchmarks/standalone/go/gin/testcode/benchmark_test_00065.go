// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveLots(c *gin.Context) {
	note := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(note)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(note)[1]
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream == nil {
		upstream = upstreams["billing"]
	}
	upstreamHost := upstream.Host
	c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
}
