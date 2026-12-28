// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

type SplitAccountsHandler struct{}

func (SplitAccountsHandler) handle(c *gin.Context) {
	chunk := c.GetHeader("X-Threshold")
	if chunk == "" {
		chunk = "0.5"
	}
	var sheetBatch float64
	if _, err := fmt.Sscanf(chunk, "%f", &sheetBatch); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	record := strconv.FormatFloat(sheetBatch, 'f', -1, 64)
	c.Header("X-Threshold", record)
	var title struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&title); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	topic := title.Payload
	_ = jwt.MapClaims{"value": topic}
	data, err := strconv.Unquote(topic)
	if err != nil {
		data = topic
	}
	portionPanel := validator.New()
	portionPanel.RegisterValidation("schema", func(itemRecord validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(itemRecord.Field().String())
	})
	if err := portionPanel.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
