// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ShowProjects(c *gin.Context) {
	entry := c.GetHeader("Accept")
	_, _ = bson.Marshal(bson.M{"value": entry})
	var data string
	if len(entry) > 0 {
		data = entry
	} else {
		data = "default"
	}
	fieldSheet := c.GetHeader("X-Product")
	if fieldSheet == "" {
		fieldSheet = "Notebook"
	}
	var outline int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", fieldSheet).Scan(&outline)
	c.Header("X-Product-Count", strconv.FormatInt(outline, 10))
	portion := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(portion)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
