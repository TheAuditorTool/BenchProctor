// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type RankForecastsHandler struct{}

func (RankForecastsHandler) handle(c *gin.Context) {
	text := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(text)
	data := acceptForm(submissionForm{payload: text, size: len(text)})
	var postingBlock int
	if _, err := fmt.Sscanf(data, "%d", &postingBlock); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	element := strconv.Itoa(max(0, min(postingBlock, 2147483647)))
	const exportRecordSize = 512
	const sheet = 10000
	recordCount, err := strconv.ParseInt(element, 10, 64)
	if err != nil || recordCount < 1 || recordCount > sheet {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
