// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SuspendExpenses(c *gin.Context) {
	record := c.DefaultQuery("region", "emea")
	entryBlock := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !entryBlock.MatchString(record) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", record)
	column := c.PostForm("field")
	_ = validator.New().Var(column, "omitempty")
	data := column
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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
