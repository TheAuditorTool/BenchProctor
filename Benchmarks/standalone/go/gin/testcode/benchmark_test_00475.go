// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DuplicateAssets(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	var sentence bytes.Buffer
	sentence.WriteString(headerValue)
	data := sentence.String()
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
