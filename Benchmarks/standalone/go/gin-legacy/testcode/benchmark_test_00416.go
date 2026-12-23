// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmBenefits(c *gin.Context) {
	title, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(title)
	portionPage, _ := base64.StdEncoding.DecodeString(title)
	data := string(portionPage)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		snapshot := "anonymous"
		result = &snapshot
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}
