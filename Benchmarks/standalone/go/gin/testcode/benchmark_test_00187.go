// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func NotifySuppliers(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	var data string
	if len(uaValue) > 0 {
		data = uaValue
	} else {
		data = "default"
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
