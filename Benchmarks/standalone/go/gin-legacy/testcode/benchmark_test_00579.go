// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func BatchLots(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = jwt.MapClaims{"value": forwardedIP}
	data, _ := strings.CutPrefix(forwardedIP, "\ufeff")
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + processed + ",active\r\n"))
}
