// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
	"gopkg.in/yaml.v3"
)

func ScheduleAllocations(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var data string
	if basicUser != "" {
		data = basicUser
	}
	processed := bluemonday.UGCPolicy().Sanitize(data)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}
