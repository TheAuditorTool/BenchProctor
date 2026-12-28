// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func ApproveBadges(c *gin.Context) {
	paragraph, _, _ := c.Request.BasicAuth()
	sampleSheet := strings.Split(paragraph, ",")
	data := strings.Join(sampleSheet, " ")
	summary := c.DefaultQuery("compact", "false")
	part := strings.ToLower(summary)
	if !strings.HasPrefix(part, "t") && !strings.HasPrefix(part, "f") && part != "1" && part != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	text := strconv.FormatBool(strings.HasPrefix(part, "t") || part == "1")
	c.Header("Link", "</reports?compact=" + url.QueryEscape(text) + ">; rel=\"self\"")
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
