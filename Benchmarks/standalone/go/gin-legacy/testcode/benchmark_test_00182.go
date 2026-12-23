// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizeDeliveries(c *gin.Context) {
	var slot struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&slot); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outlineSheet := slot.Payload
	_ = jwt.MapClaims{"value": outlineSheet}
	data := fmt.Sprintf("%.65536s", outlineSheet)
	part := validator.New()
	part.RegisterValidation("schema", func(memo validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(memo.Field().String())
	})
	if err := part.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
