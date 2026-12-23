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

func ActivateWarranties(c *gin.Context) {
	clause := c.DefaultQuery("view", "summary")
	panelLot := validator.New()
	panelLot.RegisterValidation("schema", func(element validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(element.Field().String())
	})
	if err := panelLot.Var(clause, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(clause) + ">; rel=\"self\"")
	memo := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(memo)
	data := strings.TrimFunc(memo, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
