// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io"
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func HoldDevices(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	detail := string(rawBytes)
	var draftEntry bytes.Buffer
	draftEntry.WriteString(detail)
	data := draftEntry.String()
	clause := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !clause.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
