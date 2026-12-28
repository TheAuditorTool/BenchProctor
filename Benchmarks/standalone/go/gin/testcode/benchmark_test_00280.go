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
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func BatchBadges(c *gin.Context) {
	panel := c.DefaultQuery("zoom", "1.5")
	var topicTile float64
	if _, err := fmt.Sscanf(panel, "%f", &topicTile); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	portion := strconv.FormatFloat(topicTile, 'f', -1, 64)
	log.Printf("request zoom=%s", portion)
	sectionColumn, _, _ := c.Request.BasicAuth()
	var data string
	if sectionColumn != "" {
		data = sectionColumn
	}
	remarkPanel := strings.ToLower(data)
	if !strings.HasPrefix(remarkPanel, "t") && !strings.HasPrefix(remarkPanel, "f") && remarkPanel != "1" && remarkPanel != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	phraseLine := strconv.FormatBool(strings.HasPrefix(remarkPanel, "t") || remarkPanel == "1")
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
	roleExpr, err := xpath.Compile("//user[@name='" + phraseLine + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerBatchBadges(r gin.IRouter) {
	r.Group("/badges").POST("/batch", BatchBadges)
}
