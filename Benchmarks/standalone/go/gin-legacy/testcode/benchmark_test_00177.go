// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"

	"github.com/gin-gonic/gin"
)

type BatchItinerariesHandler struct{}

func (BatchItinerariesHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var data string
	if len(multipartValue) > 0 {
		data = multipartValue
	} else {
		data = "default"
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
