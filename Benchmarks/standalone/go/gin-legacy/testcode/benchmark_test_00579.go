// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseAllocations(c *gin.Context) {
	part := c.DefaultQuery("locale", "en_US")
	textCard := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !textCard.MatchString(part) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", part)
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := fmt.Sprintf("%.65536s", uaValue)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
