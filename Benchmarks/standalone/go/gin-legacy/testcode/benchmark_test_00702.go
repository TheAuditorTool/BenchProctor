// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ReconcileRefunds(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(forwardedHost)[1]
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
