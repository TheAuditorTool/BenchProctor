// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func RestoreStores(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	row := c.GetHeader("User-Agent")
	data := row
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
