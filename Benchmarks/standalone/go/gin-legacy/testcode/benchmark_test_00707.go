// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func MergeProposals(c *gin.Context) {
	heading := c.Request.Header.Values("X-Tag")
	var tilePiece string
	if len(heading) > 0 {
		tilePiece = heading[0]
	}
	_ = (&yaml.Node{}).Encode(tilePiece)
	data := strings.ReplaceAll(tilePiece, "\x00", "")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
