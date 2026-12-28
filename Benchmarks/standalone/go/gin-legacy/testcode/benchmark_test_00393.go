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

func ConfirmCarts(c *gin.Context) {
	card := c.GetHeader("Authorization")
	_ = validator.New().Var(card, "omitempty")
	resolveUnit := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(resolveUnit, card)
	sheetBatch := c.GetHeader("X-Region")
	if sheetBatch == "" {
		sheetBatch = "emea"
	}
	phrase := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !phrase.MatchString(sheetBatch) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", sheetBatch)
	snapshot := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !snapshot[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
