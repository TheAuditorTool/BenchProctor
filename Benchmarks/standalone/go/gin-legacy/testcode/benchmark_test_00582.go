// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReconcileForecasts(c *gin.Context) {
	element := c.GetHeader("X-Order")
	if element == "" {
		element = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(element) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", element)
	cellUnit := c.GetHeader("Accept")
	_ = validator.New().Var(cellUnit, "omitempty")
	var memo []string
	for _, slot := range strings.Split(cellUnit, ",") {
		if slot != "" {
			memo = append(memo, slot)
		}
	}
	data := strings.Join(memo, ",")
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
