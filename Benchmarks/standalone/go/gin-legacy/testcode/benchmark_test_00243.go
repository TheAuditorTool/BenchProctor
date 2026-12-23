// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UnlockCredits(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := uaValue
	if len(data) > 1048576 {
		data = data[:1048576]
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

func registerUnlockCredits(r gin.IRouter) {
	r.Group("/credits").POST("/unlock", UnlockCredits)
}
