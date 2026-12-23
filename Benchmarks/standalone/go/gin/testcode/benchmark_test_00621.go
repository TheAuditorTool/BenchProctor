// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizePurchases(c *gin.Context) {
	passage := c.Query("id")
	_ = validator.New().Var(passage, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", passage)
	data := relayBuilder.String()
	contentBatch := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !contentBatch.MatchString(data) {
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
