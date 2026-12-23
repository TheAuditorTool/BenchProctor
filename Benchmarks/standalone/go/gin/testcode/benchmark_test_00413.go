// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReopenDonations(c *gin.Context) {
	var clause struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&clause); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	contentPage := clause.Item.Value
	_ = validator.New().Var(contentPage, "omitempty")
	var data string
	switch row := strings.TrimSpace(contentPage); {
	case row == "":
		data = ""
	case len(row) > 65536:
		data = row[:65536]
	default:
		data = row
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
