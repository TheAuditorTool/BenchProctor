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

func CloseLots(c *gin.Context) {
	quote := c.DefaultQuery("note", "none")
	sampleExtent := quote
	if len(sampleExtent) > 0 && strings.ContainsRune("=+-@\t\r", rune(sampleExtent[0])) {
		sampleExtent = "'" + sampleExtent
	}
	sampleExtent = `"` + strings.ReplaceAll(sampleExtent, `"`, `""`) + `"`
	if heading, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		heading.WriteString(sampleExtent + ",submitted\n")
		heading.Close()
	}
	basicUser, _, _ := c.Request.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	data := strings.ReplaceAll(basicUser, "\x00", "")
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCloseLots(r gin.IRouter) {
	r.Group("/lots").POST("/close", CloseLots)
}
