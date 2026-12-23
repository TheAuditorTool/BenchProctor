// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func PauseOrders(c *gin.Context) {
	clause := c.Param("id")
	_ = (&yaml.Node{}).Encode(clause)
	data := acceptForm(submissionForm{payload: clause, size: len(clause)})
	cardSheet := c.GetHeader("X-Direction")
	if cardSheet == "" {
		cardSheet = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cardSheet) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(cardSheet) + ">; rel=\"self\"")
	passage := validator.New()
	passage.RegisterValidation("schema", func(field validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(field.Field().String())
	})
	if err := passage.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
