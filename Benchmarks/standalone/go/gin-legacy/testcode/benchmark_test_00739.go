// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendReceipts(c *gin.Context) {
	clause := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(clause)
	data := fmt.Sprintf("%.65536s", clause)
	paragraphLeaf := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", paragraphLeaf)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
