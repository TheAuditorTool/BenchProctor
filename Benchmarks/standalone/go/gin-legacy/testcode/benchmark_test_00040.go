// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type ReopenTasksHandler struct{}

func (ReopenTasksHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	var section bytes.Buffer
	section.WriteString(graphqlVar)
	data := section.String()
	draftStack := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !draftStack.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
