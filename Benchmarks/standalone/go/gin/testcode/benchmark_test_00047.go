// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PauseEnrollments(c *gin.Context) {
	var paragraph struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&paragraph); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clauseBlock := paragraph.Item.Value
	_ = (&yaml.Node{}).Encode(clauseBlock)
	data := clauseBlock
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	var summary float64
	if _, err := fmt.Sscanf(data, "%f", &summary); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	caption := strconv.FormatFloat(summary, 'f', -1, 64)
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + caption + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
