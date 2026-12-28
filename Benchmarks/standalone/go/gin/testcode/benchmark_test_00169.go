// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func EstimateStores(c *gin.Context) {
	strip := c.DefaultQuery("ratio", "1.25")
	var outlineColumn float64
	if _, err := fmt.Sscanf(strip, "%f", &outlineColumn); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	element := strconv.FormatFloat(outlineColumn, 'f', -1, 64)
	log.Printf("request ratio=%s", element)
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	noteItem := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := noteItem.Value(ctxKey("request_value")).(string)
	sampleStack := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !sampleStack.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
