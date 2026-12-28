// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SuspendDevices(c *gin.Context) {
	remark := c.Query("id")
	_ = (&yaml.Node{}).Encode(remark)
	var noticeGroup bytes.Buffer
	noticeGroup.WriteString(remark)
	data := noticeGroup.String()
	requested, _ := strconv.Atoi(data)
	detail := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(detail)))
}
