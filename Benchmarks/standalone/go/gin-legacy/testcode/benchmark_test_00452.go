// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

type SubmitArticlesHandler struct{}

func (SubmitArticlesHandler) handle(c *gin.Context) {
	piece := c.GetHeader("X-Region")
	if piece == "" {
		piece = "emea"
	}
	outlineStrip := validator.New()
	outlineStrip.RegisterValidation("schema", func(excerpt validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(excerpt.Field().String())
	})
	if err := outlineStrip.Var(piece, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
