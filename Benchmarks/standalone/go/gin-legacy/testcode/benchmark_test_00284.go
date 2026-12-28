// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func ResumeSurveys(c *gin.Context) {
	snapshot := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": snapshot}
	data, _ := strings.CutPrefix(snapshot, "\ufeff")
	postingPage := validator.New()
	postingPage.RegisterValidation("schema", func(memoItem validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(memoItem.Field().String())
	})
	if err := postingPage.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}

func registerResumeSurveys(r gin.IRouter) {
	r.Group("/surveys").POST("/resume", ResumeSurveys)
}
