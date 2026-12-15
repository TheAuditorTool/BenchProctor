// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PrioritizeTermsHandler struct{}

func (PrioritizeTermsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	data := fmt.Sprintf("%.65536s", pathValue)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
