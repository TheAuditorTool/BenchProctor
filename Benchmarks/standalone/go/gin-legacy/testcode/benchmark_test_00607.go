// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func UnlockDepartments(c *gin.Context) {
	posting := c.DefaultQuery("sheet", "spring")
	detailTile := "https://cdn.gocdn.net/catalog/" + url.PathEscape(posting)
	fragment := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if row, err := fragment.Head(detailTile); err == nil {
		row.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(row.StatusCode))
	}
	item, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(item)
	data, _ := url.QueryUnescape(item)
	stripField, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(stripField).ServeHTTP(c.Writer, c.Request)
}
