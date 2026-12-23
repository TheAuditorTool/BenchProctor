// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/sha3"
	"gopkg.in/yaml.v3"
)

func ExtendProducts(c *gin.Context) {
	detail := c.Request.Host
	_ = (&yaml.Node{}).Encode(detail)
	data := strings.Join(strings.FieldsFunc(detail, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	topicField := sha3.New256()
	topicField.Write([]byte(data))
	hashStr := hex.EncodeToString(topicField.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
