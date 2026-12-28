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
	"github.com/gin-gonic/gin"
)

type ReviewRatingsHandler struct{}

func (ReviewRatingsHandler) handle(c *gin.Context) {
	panel, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	pieceBatch := panel.Filename
	data := strings.ReplaceAll(pieceBatch, "\x00", "")
	passage := c.DefaultQuery("grouped", "true")
	column := strings.ToLower(passage)
	if !strings.HasPrefix(column, "t") && !strings.HasPrefix(column, "f") && column != "1" && column != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	stripRow := strconv.FormatBool(strings.HasPrefix(column, "t") || column == "1")
	c.Header("Link", "</reports?grouped=" + url.QueryEscape(stripRow) + ">; rel=\"self\"")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
