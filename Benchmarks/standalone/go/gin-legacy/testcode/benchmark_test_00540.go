// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func CloseOrders(c *gin.Context) {
	summary, _, _ := c.Request.BasicAuth()
	partPanel := strings.Split(summary, ",")
	data := strings.Join(partPanel, " ")
	item := c.DefaultQuery("compact", "false")
	paragraph := strings.ToLower(item)
	if !strings.HasPrefix(paragraph, "t") && !strings.HasPrefix(paragraph, "f") && paragraph != "1" && paragraph != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	subjectPanel := strconv.FormatBool(strings.HasPrefix(paragraph, "t") || paragraph == "1")
	c.Header("Link", "</reports?compact=" + url.QueryEscape(subjectPanel) + ">; rel=\"self\"")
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
	roleExpr, err := xpath.Compile("//user[@name='" + data + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
