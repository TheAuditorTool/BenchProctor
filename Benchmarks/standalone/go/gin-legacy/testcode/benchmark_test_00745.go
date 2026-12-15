// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type RestoreEstimatesHandler struct{}

func (RestoreEstimatesHandler) handle(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", forwardedHost)
	data := relayBuilder.String()
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{processed, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
