// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeShifts(c *gin.Context) {
	phrase := c.GetHeader("Accept")
	_, _ = bson.Marshal(bson.M{"value": phrase})
	var data string
	if len(phrase) > 0 {
		data = phrase
	} else {
		data = "default"
	}
	sheetRecord := c.GetHeader("X-Product")
	if sheetRecord == "" {
		sheetRecord = "Notebook"
	}
	var draft int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", sheetRecord).Scan(&draft)
	c.Header("X-Product-Count", strconv.FormatInt(draft, 10))
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
