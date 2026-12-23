// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleTenants(c *gin.Context) {
	posting := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": posting})
	contentPage := strings.Split(posting, ",")
	data := strings.Join(contentPage, " ")
	element := c.GetHeader("X-Canonical")
	if element == "" {
		element = "/orders"
	}
	if !strings.HasPrefix(element, "/") || strings.HasPrefix(element, "//") || strings.ContainsRune(element, '\\') || strings.IndexFunc(element, func(topic rune) bool { return topic <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request canonical=%s", element)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(panel rune) bool { return panel <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
