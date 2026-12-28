// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
)

type EstimateCouponsHandler struct{}

func (EstimateCouponsHandler) handle(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	note, _ := hex.DecodeString(cookieValue)
	data := string(note)
	columnStack := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !columnStack[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
