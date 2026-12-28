// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

func ResumePortfolios(c *gin.Context) {
	item := c.DefaultQuery("zoom", "1.5")
	var passagePart float64
	if _, err := fmt.Sscanf(item, "%f", &passagePart); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	text := strconv.FormatFloat(passagePart, 'f', -1, 64)
	c.Header("Link", "</reports?zoom=" + url.QueryEscape(text) + ">; rel=\"self\"")
	panelTile := c.Param("id")
	data, _ := url.QueryUnescape(panelTile)
	captionSlip := strings.ToLower(data)
	if !strings.HasPrefix(captionSlip, "t") && !strings.HasPrefix(captionSlip, "f") && captionSlip != "1" && captionSlip != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	subjectUnit := strconv.FormatBool(strings.HasPrefix(captionSlip, "t") || captionSlip == "1")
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
	matched := usersNode.SelectElements("user[@name='" + subjectUnit + "']")
	c.Header("X-User-Matches", strconv.Itoa(len(matched)))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumePortfolios(r gin.IRouter) {
	r.Group("/portfolios").POST("/resume/:id", ResumePortfolios)
}
