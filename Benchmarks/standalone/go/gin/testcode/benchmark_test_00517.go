// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateChannels(c *gin.Context) {
	passage := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": passage})
	var data string
	switch sentenceGroup := strings.TrimSpace(passage); {
	case sentenceGroup == "":
		data = ""
	case len(sentenceGroup) > 65536:
		data = sentenceGroup[:65536]
	default:
		data = sentenceGroup
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
