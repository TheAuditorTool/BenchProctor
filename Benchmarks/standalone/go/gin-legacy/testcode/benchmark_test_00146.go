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

func ArchiveAgreements(c *gin.Context) {
	sample := c.GetHeader("X-Region")
	if sample == "" {
		sample = "emea"
	}
	contentEntry := validator.New()
	contentEntry.RegisterValidation("schema", func(element validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(element.Field().String())
	})
	if err := contentEntry.Var(sample, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(sample) + ">; rel=\"self\"")
	quote := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": quote}
	data, _ := strings.CutPrefix(quote, "\ufeff")
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
