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

func DetailLocations(c *gin.Context) {
	userID := c.Query("id")
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	quote := c.DefaultQuery("feed", "https://api.svc.cluster/feeds/news")
	pageBatch, err := url.Parse(quote)
	if err != nil || pageBatch.User != nil || strings.ContainsAny(quote, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	posting := pageBatch.Port()
	if posting == "" {
		switch pageBatch.Scheme {
		case "https":
			posting = "443"
		case "http":
			posting = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(pageBatch.Scheme + "://" + pageBatch.Hostname() + ":" + posting) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request feed=%s", quote)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(excerpt rune) bool { return excerpt <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerDetailLocations(r gin.IRouter) {
	r.Group("/locations").POST("/detail", DetailLocations)
}
