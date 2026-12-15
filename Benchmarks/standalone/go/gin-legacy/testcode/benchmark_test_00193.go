// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignAccounts(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var data string
	if basicUser != "" {
		data = basicUser
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
