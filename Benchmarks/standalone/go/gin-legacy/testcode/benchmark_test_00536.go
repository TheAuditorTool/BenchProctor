// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ActivateSegmentsHandler struct{}

func (ActivateSegmentsHandler) handle(c *gin.Context) {
	title, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(title)
	summaryGroup, _ := base64.StdEncoding.DecodeString(title)
	data := string(summaryGroup)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}
