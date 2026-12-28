// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type LockPricesHandler struct{}

func (LockPricesHandler) handle(c *gin.Context) {
	summary, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	partRecord := string(summary)
	_ = (&yaml.Node{}).Encode(partRecord)
	passageLine := context.WithValue(context.Background(), ctxKey("request_value"), partRecord)
	data, _ := passageLine.Value(ctxKey("request_value")).(string)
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
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
