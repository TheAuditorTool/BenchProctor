// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/http/httputil"
	"net/url"

	"github.com/gin-gonic/gin"
)

func ShowPledges(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := fmt.Sprintf("%.65536s", forwardedHost)
	destinations := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	upstreamBase, err := url.Parse(processed)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}
