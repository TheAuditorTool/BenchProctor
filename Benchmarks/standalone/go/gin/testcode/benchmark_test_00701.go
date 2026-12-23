// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReopenPickupsHandler struct{}

func (ReopenPickupsHandler) handle(c *gin.Context) {
	view := c.GetHeader("X-View")
	if view == "" {
		view = "summary"
	}
	subject := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !subject.MatchString(view) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-View", view)
	segmentEntry := c.Param("id")
	_ = (&yaml.Node{}).Encode(segmentEntry)
	data, _ := url.QueryUnescape(segmentEntry)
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
