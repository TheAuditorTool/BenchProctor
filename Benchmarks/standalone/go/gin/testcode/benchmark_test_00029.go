// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CreatePrograms(c *gin.Context) {
	var column struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&column)
	pageUnit := column.Variables["input"]
	data := strings.Join(strings.FieldsFunc(pageUnit, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	block := validator.New()
	block.RegisterValidation("schema", func(columnSlip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(columnSlip.Field().String())
	})
	if err := block.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
