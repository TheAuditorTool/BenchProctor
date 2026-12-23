// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ActivateTimesheets(c *gin.Context) {
	sentence := c.Param("id")
	_ = (&yaml.Node{}).Encode(sentence)
	data := strings.ReplaceAll(sentence, "\x00", "")
	paragraphBatch := c.GetHeader("X-Theme")
	if paragraphBatch == "" {
		paragraphBatch = "classic"
	}
	item := validator.New()
	item.RegisterValidation("schema", func(snapshot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(snapshot.Field().String())
	})
	if err := item.Var(paragraphBatch, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?theme=" + url.QueryEscape(paragraphBatch) + ">; rel=\"self\"")
	pid, err := syscall.ForkExec("/bin/sh", []string{"sh", "-c", "wc -l -- " + data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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

func registerActivateTimesheets(r gin.IRouter) {
	r.Group("/timesheets").POST("/activate/:id", ActivateTimesheets)
}
