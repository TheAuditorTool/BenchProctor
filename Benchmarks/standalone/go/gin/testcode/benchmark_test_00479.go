// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func AssignSeasons(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(cookieValue)
	sheet, _ := base64.StdEncoding.DecodeString(cookieValue)
	data := string(sheet)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}

func registerAssignSeasons(r gin.IRouter) {
	r.Group("/seasons").POST("/assign", AssignSeasons)
}
