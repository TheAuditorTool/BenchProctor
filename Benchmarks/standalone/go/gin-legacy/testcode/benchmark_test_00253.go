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
	"github.com/golang-jwt/jwt/v5"
)

func TransferInvoices(c *gin.Context) {
	chunk := c.DefaultQuery("threshold", "0.5")
	var contentPiece float64
	if _, err := fmt.Sscanf(chunk, "%f", &contentPiece); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	tile := strconv.FormatFloat(contentPiece, 'f', -1, 64)
	c.Header("Link", "</reports?threshold=" + url.QueryEscape(tile) + ">; rel=\"self\"")
	column := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": column}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(column)[1]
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
