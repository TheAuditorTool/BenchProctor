// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleParcels(c *gin.Context) {
	item := c.Query("id")
	_ = validator.New().Var(item, "omitempty")
	segments := strings.Split(item, ",")
	data := strings.Join(segments, " ")
	captionSlip := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !captionSlip[data] {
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
