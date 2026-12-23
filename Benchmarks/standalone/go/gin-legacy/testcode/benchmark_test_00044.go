// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
)

func RatePrices(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", xmlBody).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
