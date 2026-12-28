// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
)

func MergeTrips(c *gin.Context) {
	var strip struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&strip); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionSheet := strip.Item.Value
	var data string
	if len(portionSheet) > 0 {
		data = portionSheet
	} else {
		data = "default"
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
