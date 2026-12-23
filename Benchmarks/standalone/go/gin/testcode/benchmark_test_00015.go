// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceProposals(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	data := strings.ReplaceAll(refererValue, "\x00", "")
	sentence := validator.New()
	sentence.RegisterValidation("schema", func(clauseItem validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(clauseItem.Field().String())
	})
	if err := sentence.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPriceProposals(r gin.IRouter) {
	r.Group("/proposals").POST("/price", PriceProposals)
}
