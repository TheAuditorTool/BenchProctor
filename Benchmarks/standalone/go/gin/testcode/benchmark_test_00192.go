// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateOrders(c *gin.Context) {
	summary := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(summary)
	data := strings.TrimFunc(summary, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	elementRow := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !elementRow[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	proc, err := os.StartProcess("/bin/echo", []string{"echo", data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	procState, err := proc.Wait()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"exit": strconv.Itoa(procState.ExitCode())})
}
