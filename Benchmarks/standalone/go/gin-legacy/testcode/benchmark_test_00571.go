// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ActivateTenants(c *gin.Context) {
	var chunk struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&chunk); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionPage := chunk.Item.Value
	_ = jwt.MapClaims{"value": portionPage}
	var data string
	switch element := strings.TrimSpace(portionPage); {
	case element == "":
		data = ""
	case len(element) > 65536:
		data = element[:65536]
	default:
		data = element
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
