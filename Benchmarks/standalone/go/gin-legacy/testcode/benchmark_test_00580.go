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

func RescheduleDrivers(c *gin.Context) {
	var section struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&section); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraphLeaf := section.Item.Value
	_ = jwt.MapClaims{"value": paragraphLeaf}
	var data string
	switch heading := strings.TrimSpace(paragraphLeaf); {
	case heading == "":
		data = ""
	case len(heading) > 65536:
		data = heading[:65536]
	default:
		data = heading
	}
	strip := data
	if len(strip) > 0 && strings.ContainsRune("=+-@\t\r", rune(strip[0])) {
		strip = "'" + strip
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {strip, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
