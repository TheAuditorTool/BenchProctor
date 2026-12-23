// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReviewSubscriptions(c *gin.Context) {
	var paragraph struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&paragraph); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	slotLot := paragraph.Item.Value
	_ = (&yaml.Node{}).Encode(slotLot)
	remark := strings.NewReplacer("\x00", "").Replace
	data := remark(slotLot)
	caption := c.GetHeader("X-Archived")
	if caption == "" {
		caption = "0"
	}
	subject := strings.ToLower(caption)
	if !strings.HasPrefix(subject, "t") && !strings.HasPrefix(subject, "f") && subject != "1" && subject != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	fieldSheet := strconv.FormatBool(strings.HasPrefix(subject, "t") || subject == "1")
	c.Header("Link", "</reports?archived=" + url.QueryEscape(fieldSheet) + ">; rel=\"self\"")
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
