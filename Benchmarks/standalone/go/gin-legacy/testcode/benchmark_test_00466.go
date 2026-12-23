// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchDeliveries(c *gin.Context) {
	text := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(text)
	var textRow []string
	for _, row := range strings.Split(text, ",") {
		if row != "" {
			textRow = append(textRow, row)
		}
	}
	data := strings.Join(textRow, ",")
	fragment := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !fragment[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	block := "/var/app/data/" + data
	ioutil.WriteFile(block, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
