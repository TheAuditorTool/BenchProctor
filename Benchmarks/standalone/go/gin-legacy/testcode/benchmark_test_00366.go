// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SplitAppointments(c *gin.Context) {
	card := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": card}
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, card)
	recordExtent := c.DefaultQuery("channel", "retail")
	panel := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !panel.MatchString(recordExtent) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", recordExtent)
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

func registerSplitAppointments(r gin.IRouter) {
	r.Group("/appointments").POST("/split", SplitAppointments)
}
