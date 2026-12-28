// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RestoreDonations(c *gin.Context) {
	title := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(title) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", title)
	passageSlip := c.Request.Host
	_ = (&yaml.Node{}).Encode(passageSlip)
	var data string
	if passageSlip != "" {
		data = passageSlip
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
