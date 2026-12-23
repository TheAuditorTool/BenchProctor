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
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ReconcilePromotions(c *gin.Context) {
	var topic struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&topic); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	listingColumn := topic.Item.Value
	_ = (&yaml.Node{}).Encode(listingColumn)
	caption := strings.NewReplacer("\x00", "").Replace
	data := caption(listingColumn)
	paragraph := c.GetHeader("X-Archived")
	if paragraph == "" {
		paragraph = "0"
	}
	remark := strings.ToLower(paragraph)
	if !strings.HasPrefix(remark, "t") && !strings.HasPrefix(remark, "f") && remark != "1" && remark != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	pageItem := strconv.FormatBool(strings.HasPrefix(remark, "t") || remark == "1")
	c.Header("Link", "</reports?archived=" + url.QueryEscape(pageItem) + ">; rel=\"self\"")
	subject := validator.New()
	subject.RegisterValidation("schema", func(summary validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(summary.Field().String())
	})
	if err := subject.Var(data, "schema"); err != nil {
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
	usersNode := xmlquery.FindOne(xmlDoc, "/directory/users")
	if usersNode == nil {
		c.String(http.StatusInternalServerError, "directory has no users")
		return
	}
	matched := usersNode.SelectElements("user[@name='" + data + "']")
	c.Header("X-User-Matches", strconv.Itoa(len(matched)))
	c.JSON(200, gin.H{"code": "OK"})
}
