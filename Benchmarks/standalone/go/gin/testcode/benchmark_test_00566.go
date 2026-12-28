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
)

func ApprovePayouts(c *gin.Context) {
	column := c.GetHeader("User-Agent")
	extendExtent := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(extendExtent, column)
	sectionColumn := c.DefaultQuery("grouped", "true")
	card := strings.ToLower(sectionColumn)
	if !strings.HasPrefix(card, "t") && !strings.HasPrefix(card, "f") && card != "1" && card != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	panel := strconv.FormatBool(strings.HasPrefix(card, "t") || card == "1")
	log.Printf("request grouped=%s", panel)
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
	usersNode := xmlquery.FindOne(xmlDoc, "/directory/users")
	if usersNode == nil {
		c.String(http.StatusInternalServerError, "directory has no users")
		return
	}
	matched := usersNode.SelectElements("user[@name='" + data + "']")
	c.Header("X-User-Matches", strconv.Itoa(len(matched)))
	c.JSON(200, gin.H{"code": "OK"})
}
