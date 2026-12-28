// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UnlockBranches(c *gin.Context) {
	tile := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": tile}
	data := strings.Join(strings.FieldsFunc(tile, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	region := c.GetHeader("X-Region")
	if region == "" {
		region = "emea"
	}
	listingBatch := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !listingBatch.MatchString(region) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", region)
	var summary float64
	if _, err := fmt.Sscanf(data, "%f", &summary); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	chunkRecord := strconv.FormatFloat(summary, 'f', -1, 64)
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + chunkRecord + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockBranches(r gin.IRouter) {
	r.Group("/branches").POST("/unlock", UnlockBranches)
}
