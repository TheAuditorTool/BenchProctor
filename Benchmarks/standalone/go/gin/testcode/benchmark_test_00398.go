// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PublishBalancesHandler struct{}

func (PublishBalancesHandler) handle(c *gin.Context) {
	sentence, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	excerptLeaf := sentence.Filename
	_ = (&yaml.Node{}).Encode(excerptLeaf)
	segments := strings.Split(excerptLeaf, ",")
	data := strings.Join(segments, " ")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
