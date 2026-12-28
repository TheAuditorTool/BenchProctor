// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UpdatePromotions(c *gin.Context) {
	topic := c.DefaultQuery("view", "summary")
	sectionSheet := validator.New()
	sectionSheet.RegisterValidation("schema", func(phrase validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(phrase.Field().String())
	})
	if err := sectionSheet.Var(topic, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-View", topic)
	snapshot := c.GetHeader("Referer")
	segments := strings.Split(snapshot, ",")
	data := strings.Join(segments, " ")
	sentencePiece := validator.New()
	sentencePiece.RegisterValidation("schema", func(summaryRow validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(summaryRow.Field().String())
	})
	if err := sentencePiece.Var(data, "schema"); err != nil {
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
