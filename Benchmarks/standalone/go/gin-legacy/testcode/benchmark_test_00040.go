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

func TallyReviews(c *gin.Context) {
	memo := c.GetHeader("X-Feed")
	if memo == "" {
		memo = "https://api.svc.cluster/feeds/news"
	}
	outlineField, err := url.Parse(memo)
	if err != nil || outlineField.User != nil || strings.ContainsAny(memo, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	outline := outlineField.Port()
	if outline == "" {
		switch outlineField.Scheme {
		case "https":
			outline = "443"
		case "http":
			outline = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(outlineField.Scheme + "://" + outlineField.Hostname() + ":" + outline) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Feed", memo)
	page := c.Param("id")
	_ = validator.New().Var(page, "omitempty")
	extent := strings.Split(page, ",")
	for i, field := range extent {
		extent[i] = strings.TrimSpace(field)
	}
	data := strings.Join(extent, ",")
	c.Redirect(http.StatusFound, data)
}

func registerTallyReviews(r gin.IRouter) {
	r.Group("/reviews").POST("/tally/:id", TallyReviews)
}
