// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func TallyLoans(c *gin.Context) {
	note := c.GetHeader("Referer")
	data := fmt.Sprintf("%.65536s", note)
	cardExtent := data
	if len(cardExtent) > 0 && strings.ContainsRune("=+-@\t\r", rune(cardExtent[0])) {
		cardExtent = "'" + cardExtent
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {cardExtent, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
