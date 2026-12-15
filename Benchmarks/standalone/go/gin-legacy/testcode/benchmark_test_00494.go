// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ListTerms(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data, unquoteErr := strconv.Unquote(forwardedHost)
	if unquoteErr != nil {
		data = forwardedHost
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerListTerms(r gin.IRouter) {
	r.Group("/terms").POST("/list", ListTerms)
}
