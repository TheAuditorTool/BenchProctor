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

func CloseCourses(c *gin.Context) {
	column := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(column, "omitempty")
	data := strings.ReplaceAll(column, "\x00", "")
	pieceBlock := c.DefaultQuery("channel", "retail")
	passage := validator.New()
	passage.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(portion.Field().String())
	})
	if err := passage.Var(pieceBlock, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", pieceBlock)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
