// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ExtendPackagesHandler struct{}

func (ExtendPackagesHandler) handle(c *gin.Context) {
	listing := c.DefaultQuery("ratio", "1.25")
	var blockLine float64
	if _, err := fmt.Sscanf(listing, "%f", &blockLine); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	portion := strconv.FormatFloat(blockLine, 'f', -1, 64)
	log.Printf("request ratio=%s", portion)
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	item := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := item.Value(ctxKey("request_value")).(string)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
