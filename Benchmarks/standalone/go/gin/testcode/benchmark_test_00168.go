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

type CancelDepartmentsHandler struct{}

func (CancelDepartmentsHandler) handle(c *gin.Context) {
	sheet := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(sheet)
	captionRow := strings.NewReplacer("\x00", "").Replace
	data := captionRow(sheet)
	field := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", field)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
