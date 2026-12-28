// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PlanRentalsHandler struct{}

func (PlanRentalsHandler) handle(c *gin.Context) {
	outline := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(outline)
	var sectionStrip bytes.Buffer
	sectionStrip.WriteString(outline)
	data := sectionStrip.String()
	if annex := c.GetHeader("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
