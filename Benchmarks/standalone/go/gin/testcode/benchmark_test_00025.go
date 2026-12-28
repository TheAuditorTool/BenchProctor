// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UpdateReviews(c *gin.Context) {
	entry := c.DefaultQuery("region", "emea")
	captionCard := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !captionCard.MatchString(entry) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", entry)
	panel := c.PostForm("field")
	_ = validator.New().Var(panel, "omitempty")
	data := panel
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	portion := strings.ToLower(data)
	if !strings.HasPrefix(portion, "t") && !strings.HasPrefix(portion, "f") && portion != "1" && portion != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	slotTile := strconv.FormatBool(strings.HasPrefix(portion, "t") || portion == "1")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + slotTile + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
