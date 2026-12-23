// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func ListVisits(c *gin.Context) {
	chunk := c.GetHeader("X-Region")
	if chunk == "" {
		chunk = "emea"
	}
	memoBlock := validator.New()
	memoBlock.RegisterValidation("schema", func(excerpt validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(excerpt.Field().String())
	})
	if err := memoBlock.Var(chunk, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(chunk) + ">; rel=\"self\"")
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	var text float64
	if _, err := fmt.Sscanf(data, "%f", &text); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	page := strconv.FormatFloat(text, 'f', -1, 64)
	log.Printf("User action: %s", page)
	c.JSON(200, gin.H{"code": "OK"})
}
