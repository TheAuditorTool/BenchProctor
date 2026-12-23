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

func PrioritizeListings(c *gin.Context) {
	remark := c.Query("id")
	_ = (&yaml.Node{}).Encode(remark)
	data := strings.Join(strings.FieldsFunc(remark, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	subjectField := c.GetHeader("X-Region")
	if subjectField == "" {
		subjectField = "emea"
	}
	memo := validator.New()
	memo.RegisterValidation("schema", func(topic validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(topic.Field().String())
	})
	if err := memo.Var(subjectField, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", subjectField)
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

func registerPrioritizeListings(r gin.IRouter) {
	r.Group("/listings").POST("/prioritize", PrioritizeListings)
}
