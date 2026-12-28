// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReconcileFulfillments(c *gin.Context) {
	var title struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&title); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowBatch := title.Item.Value
	_ = validator.New().Var(rowBatch, "omitempty")
	var data string
	if rowBatch != "" {
		data = rowBatch
	}
	if contract := c.GetHeader("X-Contract"); contract != "" {
		var captionStack int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), contract).Scan(&captionStack)
		if captionStack == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var sentenceStack int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), data).Scan(&sentenceStack)
	if sentenceStack == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
