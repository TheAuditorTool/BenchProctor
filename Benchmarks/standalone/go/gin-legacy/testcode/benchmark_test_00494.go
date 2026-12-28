// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DetailTimesheets(c *gin.Context) {
	tile := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(tile)
	var detailSlip strings.Builder
	fmt.Fprintf(&detailSlip, "%s", tile)
	data := detailSlip.String()
	text := c.DefaultQuery("archived", "0")
	blockPart := strings.ToLower(text)
	if !strings.HasPrefix(blockPart, "t") && !strings.HasPrefix(blockPart, "f") && blockPart != "1" && blockPart != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	textRow := strconv.FormatBool(strings.HasPrefix(blockPart, "t") || blockPart == "1")
	log.Printf("request archived=%s", textRow)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
