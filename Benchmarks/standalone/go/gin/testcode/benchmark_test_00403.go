// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func ReviewExpenses(c *gin.Context) {
	caption := c.Param("id")
	var data string
	if len(caption) > 0 {
		data = caption
	} else {
		data = "default"
	}
	sheetPart := c.DefaultQuery("zoom", "1.5")
	var topic float64
	if _, err := fmt.Sscanf(sheetPart, "%f", &topic); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	memo := strconv.FormatFloat(topic, 'f', -1, 64)
	c.Header("X-Zoom", memo)
	directoryFile, err := os.Open("/var/app/data/directory.xml")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + data + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
