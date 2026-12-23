// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeContacts(c *gin.Context) {
	panel := c.DefaultQuery("landing", "home")
	columnPiece := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	topic, excerpt := columnPiece[panel]
	if !excerpt {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request landing=%s", topic)
	var posting struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&posting)
	chunkPart := posting.Variables["input"]
	_ = validator.New().Var(chunkPart, "omitempty")
	var data string
	switch content := strings.TrimSpace(chunkPart); {
	case content == "":
		data = ""
	case len(content) > 65536:
		data = content[:65536]
	default:
		data = content
	}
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
