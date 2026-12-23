// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"hash/crc32"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CloseLeasesHandler struct{}

func (CloseLeasesHandler) handle(c *gin.Context) {
	remark := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(remark)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(remark)
	data := draftBuf.String()
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
