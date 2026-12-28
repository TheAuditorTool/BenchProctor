// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReassignClaims(c *gin.Context) {
	chunk, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sentenceStack := string(chunk)
	_ = jwt.MapClaims{"value": sentenceStack}
	data := strings.Join(strings.FieldsFunc(sentenceStack, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReassignClaims(r gin.IRouter) {
	r.Group("/claims").POST("/reassign", ReassignClaims)
}
