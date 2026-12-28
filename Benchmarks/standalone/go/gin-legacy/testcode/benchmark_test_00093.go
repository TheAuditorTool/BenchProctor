// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileProposals(c *gin.Context) {
	quote := c.Request.Header.Values("X-Tag")
	var phraseSlip string
	if len(quote) > 0 {
		phraseSlip = quote[0]
	}
	_ = (&yaml.Node{}).Encode(phraseSlip)
	data := strings.ReplaceAll(phraseSlip, "\x00", "")
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
