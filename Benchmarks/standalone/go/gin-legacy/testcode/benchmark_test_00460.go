// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func PublishBenefits(c *gin.Context) {
	region := c.GetHeader("X-Region")
	if region == "" {
		region = "emea"
	}
	part := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !part.MatchString(region) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", region)
	paragraphSheet := c.GetHeader("User-Agent")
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
	roleExpr, err := xpath.Compile("//user[@name='" + paragraphSheet + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
