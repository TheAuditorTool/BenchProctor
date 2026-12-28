// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReschedulePickups(c *gin.Context) {
	var outline struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&outline)
	stripColumn := outline.Variables["input"]
	_ = jwt.MapClaims{"value": stripColumn}
	topic := context.WithValue(context.Background(), ctxKey("request_value"), stripColumn)
	data, _ := topic.Value(ctxKey("request_value")).(string)
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var tile int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&tile)
		if tile == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
