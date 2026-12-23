// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateMilestones(c *gin.Context) {
	note := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": note})
	data := note
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		portionBlock := "anonymous"
		result = &portionBlock
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}
