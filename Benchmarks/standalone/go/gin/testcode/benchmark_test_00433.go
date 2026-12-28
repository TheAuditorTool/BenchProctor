// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SummarizeChannelsHandler struct{}

func (SummarizeChannelsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(nestedValue)
	record := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !record.MatchString(nestedValue) {
		c.String(http.StatusBadRequest, "invalid input")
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+nestedValue+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
