// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReassignLocations(c *gin.Context) {
	part := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": part}
	data := strings.Join(strings.FieldsFunc(part, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	region := c.GetHeader("X-Region")
	if region == "" {
		region = "emea"
	}
	phraseLot := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !phraseLot.MatchString(region) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", region)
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
