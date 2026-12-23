// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PlanContacts(c *gin.Context) {
	row := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": row}
	data, _ := url.QueryUnescape(row)
	fieldUnit := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !fieldUnit.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
