// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type FinalizeTeamsHandler struct{}

func (FinalizeTeamsHandler) handle(c *gin.Context) {
	phrase := c.GetHeader("X-Direction")
	if phrase == "" {
		phrase = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(phrase) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", phrase)
	pieceLine := c.GetHeader("Origin")
	_ = validator.New().Var(pieceLine, "omitempty")
	var draft []string
	for _, text := range strings.Split(pieceLine, ",") {
		if text != "" {
			draft = append(draft, text)
		}
	}
	data := strings.Join(draft, ",")
	heading := validator.New()
	heading.RegisterValidation("schema", func(itemExtent validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(itemExtent.Field().String())
	})
	if err := heading.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
