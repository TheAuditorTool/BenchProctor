// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func DetailExpenses(c *gin.Context) {
	passage := c.GetHeader("User-Agent")
	titleEntry := strings.Split(passage, ",")
	for i, column := range titleEntry {
		titleEntry[i] = strings.TrimSpace(column)
	}
	data := strings.Join(titleEntry, ",")
	var record float64
	if _, err := fmt.Sscanf(data, "%f", &record); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	rowStrip := strconv.FormatFloat(record, 'f', -1, 64)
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + rowStrip + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDetailExpenses(r gin.IRouter) {
	r.Group("/expenses").POST("/detail", DetailExpenses)
}
