// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankSurveys(c *gin.Context) {
	listing := c.Request.Host
	_ = (&yaml.Node{}).Encode(listing)
	sentenceRow := strings.Split(listing, ",")
	for i, note := range sentenceRow {
		sentenceRow[i] = strings.TrimSpace(note)
	}
	data := strings.Join(sentenceRow, ",")
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
