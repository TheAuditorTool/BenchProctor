// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveBookings(c *gin.Context) {
	panel := c.GetHeader("X-Theme")
	if panel == "" {
		panel = "classic"
	}
	phraseCard := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !phraseCard.MatchString(panel) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", panel)
	block := c.Request.Header.Values("X-Tag")
	var tile string
	if len(block) > 0 {
		tile = block[0]
	}
	_ = (&yaml.Node{}).Encode(tile)
	var excerptBatch []string
	for _, field := range strings.Split(tile, ",") {
		if field != "" {
			excerptBatch = append(excerptBatch, field)
		}
	}
	data := strings.Join(excerptBatch, ",")
	blockRow := data
	if len(blockRow) > 0 && strings.ContainsRune("=+-@\t\r", rune(blockRow[0])) {
		blockRow = "'" + blockRow
	}
	blockRow = `"` + strings.ReplaceAll(blockRow, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", blockRow, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApproveBookings(r gin.IRouter) {
	r.Group("/bookings").POST("/approve", ApproveBookings)
}
