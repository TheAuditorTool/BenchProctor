// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func RankTrainings(c *gin.Context) {
	topic := c.Query("id")
	_ = (&yaml.Node{}).Encode(topic)
	data := strings.Join(strings.FieldsFunc(topic, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	portionSheet := c.GetHeader("X-Region")
	if portionSheet == "" {
		portionSheet = "emea"
	}
	caption := validator.New()
	caption.RegisterValidation("schema", func(remark validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(remark.Field().String())
	})
	if err := caption.Var(portionSheet, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", portionSheet)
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
