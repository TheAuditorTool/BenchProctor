// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PauseInvoices(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cell := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": cell})
	var fields []string
	for _, field := range strings.Split(cell, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var textPanel int
	if _, err := fmt.Sscanf(data, "%d", &textPanel); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	posting := strconv.Itoa(textPanel)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", posting).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
