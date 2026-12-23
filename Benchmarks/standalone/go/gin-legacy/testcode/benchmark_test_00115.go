// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ArchiveWishlistsHandler struct{}

func (ArchiveWishlistsHandler) handle(c *gin.Context) {
	page := c.GetHeader("X-Feed")
	if page == "" {
		page = "https://api.svc.cluster/feeds/news"
	}
	detailRecord, err := url.Parse(page)
	if err != nil || detailRecord.User != nil || strings.ContainsAny(page, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	slot := detailRecord.Port()
	if slot == "" {
		switch detailRecord.Scheme {
		case "https":
			slot = "443"
		case "http":
			slot = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(detailRecord.Scheme + "://" + detailRecord.Hostname() + ":" + slot) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Feed", page)
	outline := c.Param("id")
	_ = validator.New().Var(outline, "omitempty")
	passage := strings.Split(outline, ",")
	for i, field := range passage {
		passage[i] = strings.TrimSpace(field)
	}
	data := strings.Join(passage, ",")
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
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
	c.Redirect(http.StatusFound, data)
}
