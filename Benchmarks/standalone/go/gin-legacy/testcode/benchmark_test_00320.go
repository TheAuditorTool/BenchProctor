// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RatePurchases(c *gin.Context) {
	clause := c.GetHeader("X-Grouped")
	if clause == "" {
		clause = "true"
	}
	outlineExtent := strings.ToLower(clause)
	if !strings.HasPrefix(outlineExtent, "t") && !strings.HasPrefix(outlineExtent, "f") && outlineExtent != "1" && outlineExtent != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	row := strconv.FormatBool(strings.HasPrefix(outlineExtent, "t") || outlineExtent == "1")
	log.Printf("request grouped=%s", row)
	tile := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(tile)
	data := tile
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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
