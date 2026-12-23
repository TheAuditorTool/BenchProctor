// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ActivateReturns(c *gin.Context) {
	block, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageBatch := string(block)
	var data string
	if pageBatch != "" {
		data = pageBatch
	}
	content := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(content))
}
