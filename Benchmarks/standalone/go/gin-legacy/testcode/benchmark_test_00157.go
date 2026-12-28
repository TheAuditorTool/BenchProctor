// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ApproveProgramsHandler struct{}

func (ApproveProgramsHandler) handle(c *gin.Context) {
	passage := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(passage)
	data := strings.Join(strings.FieldsFunc(passage, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	postingPanel := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", postingPanel)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
