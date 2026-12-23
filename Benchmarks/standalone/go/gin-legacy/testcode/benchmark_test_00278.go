// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"os/exec"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldCredits(c *gin.Context) {
	snapshot := c.GetHeader("X-Region")
	if snapshot == "" {
		snapshot = "emea"
	}
	exec.Command("logger", "-t", "report-api", "--", snapshot).Run()
	passageLot, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraph := string(passageLot)
	_ = (&yaml.Node{}).Encode(paragraph)
	var data string
	if paragraph != "" {
		data = paragraph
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

func registerHoldCredits(r gin.IRouter) {
	r.Group("/credits").POST("/hold", HoldCredits)
}
