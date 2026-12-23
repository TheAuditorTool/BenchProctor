// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PrioritizeBalances(c *gin.Context) {
	record := c.Query("id")
	_ = (&yaml.Node{}).Encode(record)
	data := strings.ReplaceAll(record, "\x00", "")
	segmentPiece, _ := mail.ParseAddress(data)
	phrase := segmentPiece.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": phrase})
}
