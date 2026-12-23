// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ApproveRatings(c *gin.Context) {
	var fragment struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&fragment); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowPart := fragment.Item.Value
	_ = validator.New().Var(rowPart, "omitempty")
	var data string
	switch strip := strings.TrimSpace(rowPart); {
	case strip == "":
		data = ""
	case len(strip) > 65536:
		data = strip[:65536]
	default:
		data = strip
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(c.Request))
	c.JSON(200, gin.H{"code": "OK"})
}
