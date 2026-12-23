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

func ReschedulePromotions(c *gin.Context) {
	row := c.DefaultQuery("sheet", "spring")
	outlineField := "https://cdn.gocdn.net/catalog/" + url.PathEscape(row)
	listing := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if caption, err := listing.Head(outlineField); err == nil {
		caption.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(caption.StatusCode))
	}
	fragment, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(fragment)
	data, _ := url.QueryUnescape(fragment)
	segmentLot := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	notice, err := url.Parse(segmentLot)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(notice).ServeHTTP(c.Writer, c.Request)
}
