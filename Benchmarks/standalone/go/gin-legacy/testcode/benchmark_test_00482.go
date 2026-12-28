// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmLessons(c *gin.Context) {
	var snapshot struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&snapshot); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	itemField := snapshot.Payload
	_ = jwt.MapClaims{"value": itemField}
	data := fmt.Sprintf("%.65536s", itemField)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !validPattern.MatchString(data) {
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

func registerConfirmLessons(r gin.IRouter) {
	r.Group("/lessons").POST("/confirm", ConfirmLessons)
}
