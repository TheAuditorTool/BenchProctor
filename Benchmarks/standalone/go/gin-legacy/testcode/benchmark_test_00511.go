// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type DetailClaimsHandler struct{}

func (DetailClaimsHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(multipartValue)[1]
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	log.Printf("User action: %s", processed)
	c.JSON(200, gin.H{"code": "OK"})
}
