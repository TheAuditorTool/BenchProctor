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

type ExtendVehiclesHandler struct{}

func (ExtendVehiclesHandler) handle(c *gin.Context) {
	summary := c.GetHeader("X-Feed")
	if summary == "" {
		summary = "https://api.svc.cluster/feeds/news"
	}
	tileSlip, err := url.Parse(summary)
	if err != nil || tileSlip.User != nil || strings.ContainsAny(summary, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	fragment := tileSlip.Port()
	if fragment == "" {
		switch tileSlip.Scheme {
		case "https":
			fragment = "443"
		case "http":
			fragment = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(tileSlip.Scheme + "://" + tileSlip.Hostname() + ":" + fragment) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	snapshot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if card, err := snapshot.Head(summary); err == nil {
		card.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(card.StatusCode))
	}
	var fieldBatch struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&fieldBatch); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	chunk := fieldBatch.Item.Value
	_ = (&yaml.Node{}).Encode(chunk)
	listing := context.WithValue(context.Background(), ctxKey("request_value"), chunk)
	data, _ := listing.Value(ctxKey("request_value")).(string)
	slotExtent := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(slotExtent)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}
