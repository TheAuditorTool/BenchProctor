// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DetailContracts(c *gin.Context) {
	record := c.GetHeader("Accept")
	data, err := strconv.Unquote(record)
	if err != nil {
		data = record
	}
	passageCard := c.GetHeader("X-Theme")
	if passageCard == "" {
		passageCard = "classic"
	}
	sample := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !sample.MatchString(passageCard) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", passageCard)
	cell := validator.New()
	cell.RegisterValidation("schema", func(summary validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(summary.Field().String())
	})
	if err := cell.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
