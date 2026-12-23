// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SummarizeChannelsHandler struct{}

func (SummarizeChannelsHandler) handle(c *gin.Context) {
	var cell struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&cell)
	captionColumn := cell.Variables["input"]
	_ = (&yaml.Node{}).Encode(captionColumn)
	var quote strings.Builder
	fmt.Fprintf(&quote, "%s", captionColumn)
	data := quote.String()
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
