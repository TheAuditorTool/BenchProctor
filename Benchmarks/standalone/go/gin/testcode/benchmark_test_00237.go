// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func SummarizePlans(c *gin.Context) {
	var segment struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&segment); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	fragmentPage := segment.Item.Value
	var data string
	if len(fragmentPage) > 0 {
		data = fragmentPage
	} else {
		data = "default"
	}
	recordTile := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", recordTile)
	c.JSON(200, gin.H{"code": "OK"})
}
