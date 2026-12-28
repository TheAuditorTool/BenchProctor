// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchVisits(c *gin.Context) {
	block := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(block)
	data := acceptForm(submissionForm{payload: block, size: len(block)})
	remarkPage := data
	if len(remarkPage) > 0 && strings.ContainsRune("=+-@\t\r", rune(remarkPage[0])) {
		remarkPage = "'" + remarkPage
	}
	remarkPage = `"` + strings.ReplaceAll(remarkPage, `"`, `""`) + `"`
	row := strings.Join([]string{remarkPage, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerBatchVisits(r gin.IRouter) {
	r.Group("/visits").POST("/batch", BatchVisits)
}
