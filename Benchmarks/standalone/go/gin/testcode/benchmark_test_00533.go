// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReservePurchases(c *gin.Context) {
	var column struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&column)
	fieldStrip := column.Variables["input"]
	data := strings.Join(strings.FieldsFunc(fieldStrip, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
