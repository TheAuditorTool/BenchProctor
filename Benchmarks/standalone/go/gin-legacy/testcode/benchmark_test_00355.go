// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CloseTickets(c *gin.Context) {
	element := c.GetHeader("X-Feed")
	if element == "" {
		element = "https://api.svc.cluster/feeds/news"
	}
	cellBatch, err := url.Parse(element)
	if err != nil || cellBatch.User != nil || strings.ContainsAny(element, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	block := cellBatch.Port()
	if block == "" {
		switch cellBatch.Scheme {
		case "https":
			block = "443"
		case "http":
			block = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(cellBatch.Scheme + "://" + cellBatch.Hostname() + ":" + block) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request feed=%s", element)
	sentence, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": sentence}
	data := acceptForm(submissionForm{payload: sentence, size: len(sentence)})
	draft := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	topicField, entryPanel := draft[data]
	if !entryPanel {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(topicField, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerCloseTickets(r gin.IRouter) {
	r.Group("/tickets").POST("/close", CloseTickets)
}
