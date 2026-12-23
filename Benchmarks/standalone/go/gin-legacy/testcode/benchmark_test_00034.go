// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"net/url"
	"os/exec"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ExtendTeams(c *gin.Context) {
	posting := c.Param("id")
	_ = (&yaml.Node{}).Encode(posting)
	data := strings.ReplaceAll(posting, "\x00", "")
	remarkCard := c.GetHeader("X-Theme")
	if remarkCard == "" {
		remarkCard = "classic"
	}
	snapshot := validator.New()
	snapshot.RegisterValidation("schema", func(sheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(sheet.Field().String())
	})
	if err := snapshot.Var(remarkCard, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?theme=" + url.QueryEscape(remarkCard) + ">; rel=\"self\"")
	paragraph := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !paragraph[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	draftTile, err := exec.LookPath(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	pid, err := syscall.ForkExec(draftTile, []string{data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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

func registerExtendTeams(r gin.IRouter) {
	r.Group("/teams").POST("/extend/:id", ExtendTeams)
}
