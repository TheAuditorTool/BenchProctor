// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SchedulePeriods(c *gin.Context) {
	column := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(column)
	data := strings.Join(strings.FieldsFunc(column, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSchedulePeriods(r gin.IRouter) {
	r.Group("/periods").POST("/schedule", SchedulePeriods)
}
