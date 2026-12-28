// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleTeams(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	portion := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := portion.Value(ctxKey("request_value")).(string)
	requested, _ := strconv.Atoi(data)
	chunkStack := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(chunkStack)))
}
