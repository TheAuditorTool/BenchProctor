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

type ReopenAccountsHandler struct{}

func (ReopenAccountsHandler) handle(c *gin.Context) {
	passage := c.GetHeader("Referer")
	pagePanel := strings.Split(passage, ",")
	data := strings.Join(pagePanel, " ")
	panel := c.DefaultQuery("channel", "retail")
	entry := validator.New()
	entry.RegisterValidation("schema", func(quoteStack validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(quoteStack.Field().String())
	})
	if err := entry.Var(panel, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(panel) + ">; rel=\"self\"")
	itemTile := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !itemTile.MatchString(data) {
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
