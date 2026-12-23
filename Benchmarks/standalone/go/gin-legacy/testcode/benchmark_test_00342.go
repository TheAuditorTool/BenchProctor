// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func TransferBatches(c *gin.Context) {
	tile := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(tile) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", tile)
	stripField := c.Param("id")
	data, _ := url.QueryUnescape(stripField)
	var outline float64
	if _, err := fmt.Sscanf(data, "%f", &outline); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	column := strconv.FormatFloat(outline, 'f', -1, 64)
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + column + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
