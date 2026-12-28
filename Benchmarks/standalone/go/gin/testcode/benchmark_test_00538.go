// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func FinalizePayments(c *gin.Context) {
	var fragment struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&fragment)
	clauseBatch := fragment.Variables["input"]
	_ = validator.New().Var(clauseBatch, "omitempty")
	data, err := strconv.Unquote(clauseBatch)
	if err != nil {
		data = clauseBatch
	}
	postingUnit := c.GetHeader("X-Previous")
	if postingUnit == "" {
		postingUnit = "/account/settings"
	}
	if !strings.HasPrefix(postingUnit, "/") || strings.HasPrefix(postingUnit, "//") || strings.ContainsRune(postingUnit, '\\') || strings.IndexFunc(postingUnit, func(memoExtent rune) bool { return memoExtent <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request previous=%s", postingUnit)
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
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

func registerFinalizePayments(r gin.IRouter) {
	r.Group("/payments").POST("/finalize", FinalizePayments)
}
