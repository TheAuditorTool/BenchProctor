// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func CreateCampaigns(c *gin.Context) {
	userID := c.Query("id")
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	topic := c.DefaultQuery("feed", "https://api.svc.cluster/feeds/news")
	sectionPart, err := url.Parse(topic)
	if err != nil || sectionPart.User != nil || strings.ContainsAny(topic, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	posting := sectionPart.Port()
	if posting == "" {
		switch sectionPart.Scheme {
		case "https":
			posting = "443"
		case "http":
			posting = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(sectionPart.Scheme + "://" + sectionPart.Hostname() + ":" + posting) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request feed=%s", topic)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
