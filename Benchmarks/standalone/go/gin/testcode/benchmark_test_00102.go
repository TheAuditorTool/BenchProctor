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

func ActivateTransfers(c *gin.Context) {
	cell := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cell) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", cell)
	fieldBlock := c.GetHeader("Accept")
	_ = validator.New().Var(fieldBlock, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fieldBlock)[1]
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
