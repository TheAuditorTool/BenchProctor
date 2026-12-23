// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type UpdateFulfillmentsHandler struct{}

func (UpdateFulfillmentsHandler) handle(c *gin.Context) {
	strip := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": strip})
	data := strip
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}
