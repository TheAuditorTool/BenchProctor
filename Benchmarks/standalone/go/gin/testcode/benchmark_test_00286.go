// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ShowCoupons(c *gin.Context) {
	var note struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&note); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	draftGroup := note.Payload
	_ = (&yaml.Node{}).Encode(draftGroup)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", draftGroup)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}
