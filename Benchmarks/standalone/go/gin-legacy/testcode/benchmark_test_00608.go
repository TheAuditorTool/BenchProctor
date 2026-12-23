// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"os/exec"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReopenInvoices(c *gin.Context) {
	sentence := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(sentence)
	segments := strings.Split(sentence, ",")
	data := strings.Join(segments, " ")
	captionSlip := c.DefaultQuery("view", "summary")
	exec.Command("logger", "-t", "report-api", "--", captionSlip).Run()
	pid, err := syscall.ForkExec("/usr/bin/wc", []string{"wc", "-l", "--", data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	var spawnStatus syscall.WaitStatus
	if _, err := syscall.Wait4(pid, &spawnStatus, 0, nil); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"exit": strconv.Itoa(spawnStatus.ExitStatus())})
}

func registerReopenInvoices(r gin.IRouter) {
	r.Group("/invoices").POST("/reopen", ReopenInvoices)
}
