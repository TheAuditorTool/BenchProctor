// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PlanReceiptsHandler struct{}

func (PlanReceiptsHandler) handle(c *gin.Context) {
	chunk := c.PostForm("multipart_field")
	summaryPiece := validator.New()
	summaryPiece.RegisterValidation("schema", func(sample validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(sample.Field().String())
	})
	if err := summaryPiece.Var(chunk, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", chunk)
	c.JSON(200, gin.H{"code": "OK"})
}
