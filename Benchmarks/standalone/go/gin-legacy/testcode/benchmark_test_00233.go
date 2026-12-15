// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizeVendors(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data := fmt.Sprintf("%.65536s", acceptValue)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
