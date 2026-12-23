// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RatePortfolios(c *gin.Context) {
	detail := c.GetHeader("Origin")
	_ = validator.New().Var(detail, "omitempty")
	panelGroup := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	cell, err := url.Parse(panelGroup)
	if err != nil || cell.User != nil || strings.ContainsAny(panelGroup, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	piece := cell.Port()
	if piece == "" {
		switch cell.Scheme {
		case "https":
			piece = "443"
		case "http":
			piece = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(cell.Scheme + "://" + cell.Hostname() + ":" + piece) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	element := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if phraseEntry, err := element.Head(panelGroup); err == nil {
		phraseEntry.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(phraseEntry.StatusCode))
	}
	upstreamBase, err := url.Parse(detail)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}
