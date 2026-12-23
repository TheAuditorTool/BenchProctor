// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type TallyCoursesHandler struct{}

func (TallyCoursesHandler) handle(c *gin.Context) {
	card := c.DefaultQuery("view", "summary")
	cellPage := validator.New()
	cellPage.RegisterValidation("schema", func(part validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(part.Field().String())
	})
	if err := cellPage.Var(card, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(card) + ">; rel=\"self\"")
	slot := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(slot)
	data := strings.TrimFunc(slot, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
