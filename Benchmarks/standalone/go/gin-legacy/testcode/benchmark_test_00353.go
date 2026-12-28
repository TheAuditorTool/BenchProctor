// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func UnlockTenants(c *gin.Context) {
	fragment := c.GetHeader("X-Feed")
	if fragment == "" {
		fragment = "https://api.svc.cluster/feeds/news"
	}
	sectionStrip, err := url.Parse(fragment)
	if err != nil || sectionStrip.User != nil || strings.ContainsAny(fragment, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	snapshot := sectionStrip.Port()
	if snapshot == "" {
		switch sectionStrip.Scheme {
		case "https":
			snapshot = "443"
		case "http":
			snapshot = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(sectionStrip.Scheme + "://" + sectionStrip.Hostname() + ":" + snapshot) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	chunk := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if listing, err := chunk.Head(fragment); err == nil {
		listing.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(listing.StatusCode))
	}
	var partLeaf struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&partLeaf); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	card := partLeaf.Item.Value
	_ = (&yaml.Node{}).Encode(card)
	summary := context.WithValue(context.Background(), ctxKey("request_value"), card)
	data, _ := summary.Value(ctxKey("request_value")).(string)
	upstreamBase, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}
