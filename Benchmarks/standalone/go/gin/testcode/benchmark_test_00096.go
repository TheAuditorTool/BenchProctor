// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CreateCoupons(c *gin.Context) {
	entry, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(entry)
	entryExtent := strings.Split(entry, ",")
	data := strings.Join(entryExtent, " ")
	element := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(element)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

func registerCreateCoupons(r gin.IRouter) {
	r.Group("/coupons").POST("/create", CreateCoupons)
}
