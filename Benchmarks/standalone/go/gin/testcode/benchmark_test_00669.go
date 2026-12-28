// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PinAddresses(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	var summary []string
	for _, draftLine := range strings.Split(tagHeader, ",") {
		if draftLine != "" {
			summary = append(summary, draftLine)
		}
	}
	data := strings.Join(summary, ",")
	chunk := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !chunk.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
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
