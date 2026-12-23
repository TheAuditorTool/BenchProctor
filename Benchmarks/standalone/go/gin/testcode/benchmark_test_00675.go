// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleSeasons(c *gin.Context) {
	passage := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": passage})
	unfoldLeaf := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(unfoldLeaf, passage)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSettleSeasons(r gin.IRouter) {
	r.Group("/seasons").POST("/settle", SettleSeasons)
}
