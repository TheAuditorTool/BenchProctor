// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PinTenants(c *gin.Context) {
	row := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(row)
	var topicRecord []string
	for _, fragment := range strings.Split(row, ",") {
		if fragment != "" {
			topicRecord = append(topicRecord, fragment)
		}
	}
	data := strings.Join(topicRecord, ",")
	notice := filepath.Clean(data)
	ioutil.WriteFile("/var/app/data/"+notice, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPinTenants(r gin.IRouter) {
	r.Group("/tenants").POST("/pin", PinTenants)
}
