// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchPayouts(c *gin.Context) {
	userID := c.Query("id")
	_ = (&yaml.Node{}).Encode(userID)
	panel, _ := hex.DecodeString(userID)
	data := string(panel)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		c.JSON(http.StatusOK, map[string]string{"name": *result})
	} else {
		c.String(404, "not found")
	}
}
