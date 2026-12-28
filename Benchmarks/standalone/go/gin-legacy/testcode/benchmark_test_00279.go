// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/sha3"
	"gopkg.in/yaml.v3"
)

type RateProductsHandler struct{}

func (RateProductsHandler) handle(c *gin.Context) {
	chunk := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(chunk)
	data := strings.Join(strings.FieldsFunc(chunk, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	entryBatch := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", entryBatch)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
