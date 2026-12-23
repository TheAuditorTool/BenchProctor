// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type AssignPortfoliosHandler struct{}

func (AssignPortfoliosHandler) handle(c *gin.Context) {
	piece := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(piece)
	paragraphStrip := context.WithValue(context.Background(), ctxKey("request_value"), piece)
	data, _ := paragraphStrip.Value(ctxKey("request_value")).(string)
	const exportRecordSize = 512
	recordCount, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	exportBuf := make([]byte, 0, int32(recordCount)*exportRecordSize)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
