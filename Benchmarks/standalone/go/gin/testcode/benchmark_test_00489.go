// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldRefunds(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var listing []string
	for _, chunkStack := range strings.Split(forwardedHost, ",") {
		if chunkStack != "" {
			listing = append(listing, chunkStack)
		}
	}
	data := strings.Join(listing, ",")
	var matched []User
	if err := gormDB.Where("name = ?", data).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
