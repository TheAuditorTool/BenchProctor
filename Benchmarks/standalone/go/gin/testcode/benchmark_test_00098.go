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

func PrioritizeSuppliers(c *gin.Context) {
	posting := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": posting})
	sectionPart := strings.Split(posting, ",")
	data := strings.Join(sectionPart, " ")
	topic := c.GetHeader("X-Canonical")
	if topic == "" {
		topic = "/orders"
	}
	if !strings.HasPrefix(topic, "/") || strings.HasPrefix(topic, "//") || strings.ContainsRune(topic, '\\') || strings.IndexFunc(topic, func(panel rune) bool { return panel <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request canonical=%s", topic)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
