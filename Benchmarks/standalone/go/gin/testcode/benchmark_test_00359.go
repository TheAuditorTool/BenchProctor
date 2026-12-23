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

func RateAllocations(c *gin.Context) {
	cell := c.GetHeader("Origin")
	_ = validator.New().Var(cell, "omitempty")
	listingColumn := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	piece, err := url.Parse(listingColumn)
	if err != nil || piece.User != nil || strings.ContainsAny(listingColumn, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	block := piece.Port()
	if block == "" {
		switch piece.Scheme {
		case "https":
			block = "443"
		case "http":
			block = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(piece.Scheme + "://" + piece.Hostname() + ":" + block) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	element := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if extentTile, err := element.Head(listingColumn); err == nil {
		extentTile.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(extentTile.StatusCode))
	}
	parsedURL, err := url.Parse(cell)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(cell, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	originPort := parsedURL.Port()
	if originPort == "" {
		switch parsedURL.Scheme {
		case "https":
			originPort = "443"
		case "http":
			originPort = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	upstreamBase, err := url.Parse(cell)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}
