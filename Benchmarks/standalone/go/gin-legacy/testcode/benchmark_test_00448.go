// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

type SummarizePickupsHandler struct{}

func (SummarizePickupsHandler) handle(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(refererValue)
	data := draftBuf.String()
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
