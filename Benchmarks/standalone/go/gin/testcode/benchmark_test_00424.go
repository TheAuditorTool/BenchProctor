// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type TransferGrantsHandler struct{}

func (TransferGrantsHandler) handle(c *gin.Context) {
	panel := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(panel) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", panel)
	paragraphColumn := c.GetHeader("Accept")
	_ = validator.New().Var(paragraphColumn, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(paragraphColumn)[1]
	paragraph := validator.New()
	paragraph.RegisterValidation("schema", func(fieldSheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(fieldSheet.Field().String())
	})
	if err := paragraph.Var(data, "schema"); err != nil {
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
