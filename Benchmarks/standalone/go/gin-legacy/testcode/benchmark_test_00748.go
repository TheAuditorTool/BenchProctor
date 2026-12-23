// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SummarizePrices(c *gin.Context) {
	var part struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&part); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraphExtent := part.Payload
	_ = jwt.MapClaims{"value": paragraphExtent}
	slot := strings.NewReplacer("\x00", "").Replace
	data := slot(paragraphExtent)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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

func registerSummarizePrices(r gin.IRouter) {
	r.Group("/prices").POST("/summarize", SummarizePrices)
}
