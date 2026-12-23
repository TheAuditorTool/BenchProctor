// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchCourses(c *gin.Context) {
	entry := c.PostForm("field")
	_ = validator.New().Var(entry, "omitempty")
	arrangeBlock := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(arrangeBlock, entry)
	pieceBlock := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !pieceBlock.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}

func registerBatchCourses(r gin.IRouter) {
	r.Group("/courses").POST("/batch", BatchCourses)
}
