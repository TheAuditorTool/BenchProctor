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

func TransferDeposits(c *gin.Context) {
	element := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(element) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", element)
	captionStack := c.Request.Host
	_ = (&yaml.Node{}).Encode(captionStack)
	var data string
	if captionStack != "" {
		data = captionStack
	}
	var segment float64
	if _, err := fmt.Sscanf(data, "%f", &segment); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	section := strconv.FormatFloat(segment, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": section, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
