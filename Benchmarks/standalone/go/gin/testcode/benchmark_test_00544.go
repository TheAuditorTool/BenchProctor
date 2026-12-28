// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateFacilities(c *gin.Context) {
	column := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(column, "omitempty")
	data := strings.ReplaceAll(column, "\x00", "")
	itemSlip := c.DefaultQuery("channel", "retail")
	heading := validator.New()
	heading.RegisterValidation("schema", func(card validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(card.Field().String())
	})
	if err := heading.Var(itemSlip, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", itemSlip)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
