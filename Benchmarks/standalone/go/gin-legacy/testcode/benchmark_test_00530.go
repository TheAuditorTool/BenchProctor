// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

type UnlockKitsHandler struct{}

func (UnlockKitsHandler) handle(c *gin.Context) {
	chunk := c.GetHeader("X-Region")
	if chunk == "" {
		chunk = "emea"
	}
	chunkField := validator.New()
	chunkField.RegisterValidation("schema", func(section validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(section.Field().String())
	})
	if err := chunkField.Var(chunk, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(chunk) + ">; rel=\"self\"")
	element := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": element}
	data, _ := strings.CutPrefix(element, "\ufeff")
	cardEntry := validator.New()
	cardEntry.RegisterValidation("schema", func(remarkGroup validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(remarkGroup.Field().String())
	})
	if err := cardEntry.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
