// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func UpdateSegments(c *gin.Context) {
	chunk := c.Param("id")
	_ = (&yaml.Node{}).Encode(chunk)
	quotePart := strings.Split(chunk, ",")
	data := strings.Join(quotePart, " ")
	title := c.GetHeader("X-Caller")
	if title == "" {
		title = "web"
	}
	topic := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(title, "****")
	c.Header("Link", "</reports?caller=" + url.QueryEscape(topic) + ">; rel=\"self\"")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
