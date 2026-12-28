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

func PauseCampaigns(c *gin.Context) {
	sample, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": sample}
	splitFields := strings.Split(sample, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	fieldPanel := data
	if len(fieldPanel) > 0 && strings.ContainsRune("=+-@\t\r", rune(fieldPanel[0])) {
		fieldPanel = "'" + fieldPanel
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{fieldPanel, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
