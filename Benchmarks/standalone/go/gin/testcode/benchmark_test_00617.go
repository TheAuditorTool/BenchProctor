// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileReceipts(c *gin.Context) {
	quote := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": quote})
	var data string
	switch cellSheet := strings.TrimSpace(quote); {
	case cellSheet == "":
		data = ""
	case len(cellSheet) > 65536:
		data = cellSheet[:65536]
	default:
		data = cellSheet
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
