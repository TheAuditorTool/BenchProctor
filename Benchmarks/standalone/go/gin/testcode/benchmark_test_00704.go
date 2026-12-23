// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TrackReviews(c *gin.Context) {
	strip := c.Request.Host
	_ = (&yaml.Node{}).Encode(strip)
	passageCard := context.WithValue(context.Background(), ctxKey("request_value"), strip)
	data, _ := passageCard.Value(ctxKey("request_value")).(string)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
