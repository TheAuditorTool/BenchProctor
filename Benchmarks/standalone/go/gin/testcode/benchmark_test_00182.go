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

type HoldLoansHandler struct{}

func (HoldLoansHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clause := string(rawBytes)
	var entrySheet bytes.Buffer
	entrySheet.WriteString(clause)
	data := entrySheet.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
