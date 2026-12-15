// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

type LockAssetsHandler struct{}

func (LockAssetsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	data, _ := strings.CutPrefix(jsonValue, "\ufeff")
	var mdBuf bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &mdBuf); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := mdBuf.String()
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
