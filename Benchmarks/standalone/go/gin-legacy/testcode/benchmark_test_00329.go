// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PauseWarranties(c *gin.Context) {
	paragraph := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(paragraph)
	var cardEntry strings.Builder
	fmt.Fprintf(&cardEntry, "%s", paragraph)
	data := cardEntry.String()
	summary := c.DefaultQuery("archived", "0")
	text := strings.ToLower(summary)
	if !strings.HasPrefix(text, "t") && !strings.HasPrefix(text, "f") && text != "1" && text != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	tile := strconv.FormatBool(strings.HasPrefix(text, "t") || text == "1")
	log.Printf("request archived=%s", tile)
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
