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

type PausePurchasesHandler struct{}

func (PausePurchasesHandler) handle(c *gin.Context) {
	slot := c.GetHeader("X-Order")
	if slot == "" {
		slot = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(slot) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", slot)
	blockPart := c.GetHeader("Accept")
	_ = validator.New().Var(blockPart, "omitempty")
	var part []string
	for _, clause := range strings.Split(blockPart, ",") {
		if clause != "" {
			part = append(part, clause)
		}
	}
	data := strings.Join(part, ",")
	element := validator.New()
	element.RegisterValidation("schema", func(tileSlip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(tileSlip.Field().String())
	})
	if err := element.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
