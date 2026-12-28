// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func HoldShipments(c *gin.Context) {
	text := c.Request.Header.Values("X-Tag")
	var summaryLine string
	if len(text) > 0 {
		summaryLine = text[0]
	}
	_ = jwt.MapClaims{"value": summaryLine}
	paragraph := context.WithValue(context.Background(), ctxKey("request_value"), summaryLine)
	data, _ := paragraph.Value(ctxKey("request_value")).(string)
	item := c.GetHeader("X-Sort")
	if item == "" {
		item = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(item) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request sort=%s", item)
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
