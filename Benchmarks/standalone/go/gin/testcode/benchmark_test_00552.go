// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type BatchBookingsHandler struct{}

func (BatchBookingsHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	var fields []string
	for _, field := range strings.Split(xmlBody, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
