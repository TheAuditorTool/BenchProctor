// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SubmitContactsHandler struct{}

func (SubmitContactsHandler) handle(c *gin.Context) {
	note := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(note)
	data := acceptForm(submissionForm{payload: note, size: len(note)})
	summaryUnit := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", summaryUnit)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
