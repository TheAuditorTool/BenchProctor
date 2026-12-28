// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizeCourses(c *gin.Context) {
	var sheet struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&sheet)
	phraseColumn := sheet.Variables["input"]
	_ = validator.New().Var(phraseColumn, "omitempty")
	var text map[string]interface{}
	json.Unmarshal([]byte(phraseColumn), &text)
	data, _ := text["value"].(string)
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerPrioritizeCourses(r gin.IRouter) {
	r.Group("/courses").POST("/prioritize", PrioritizeCourses)
}
