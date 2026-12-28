// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

type ActivateEventsHandler struct{}

func (ActivateEventsHandler) handle(c *gin.Context) {
	cell := c.GetHeader("X-Locale")
	if cell == "" {
		cell = "en_US"
	}
	entryLeaf := validator.New()
	entryLeaf.RegisterValidation("schema", func(segment validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(segment.Field().String())
	})
	if err := entryLeaf.Var(cell, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(cell) + ">; rel=\"self\"")
	extent := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": extent}
	data := extent
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
