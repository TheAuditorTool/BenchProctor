// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PlanWorkordersHandler struct{}

func (PlanWorkordersHandler) handle(c *gin.Context) {
	content := c.DefaultQuery("shortcut", "orders")
	sectionPart := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	quote, posting := sectionPart[content]
	if !posting {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request shortcut=%s", quote)
	element := c.PostForm("multipart_field")
	_ = validator.New().Var(element, "omitempty")
	var sectionStack []string
	for _, excerpt := range strings.Split(element, ",") {
		if excerpt != "" {
			sectionStack = append(sectionStack, excerpt)
		}
	}
	data := strings.Join(sectionStack, ",")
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
