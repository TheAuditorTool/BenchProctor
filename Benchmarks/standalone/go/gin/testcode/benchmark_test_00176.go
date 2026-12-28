// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type DuplicateRegistrationsHandler struct{}

func (DuplicateRegistrationsHandler) handle(c *gin.Context) {
	entry := c.GetHeader("Referer")
	noticePage := strings.Split(entry, ",")
	data := strings.Join(noticePage, " ")
	panel := c.DefaultQuery("channel", "retail")
	portion := validator.New()
	portion.RegisterValidation("schema", func(column validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(column.Field().String())
	})
	if err := portion.Var(panel, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(panel) + ">; rel=\"self\"")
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
