// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

func PrioritizePortfolios(c *gin.Context) {
	item := c.DefaultQuery("zoom", "1.5")
	var chunkStrip float64
	if _, err := fmt.Sscanf(item, "%f", &chunkStrip); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	strip := strconv.FormatFloat(chunkStrip, 'f', -1, 64)
	c.Header("Link", "</reports?zoom=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	summary := c.Param("id")
	data, _ := url.QueryUnescape(summary)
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
	usersNode := xmlquery.FindOne(xmlDoc, "/directory/users")
	if usersNode == nil {
		c.String(http.StatusInternalServerError, "directory has no users")
		return
	}
	matched := usersNode.SelectElements("user[@name='" + data + "']")
	c.Header("X-User-Matches", strconv.Itoa(len(matched)))
	c.JSON(200, gin.H{"code": "OK"})
}
