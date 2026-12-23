// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ExtendPaymentsHandler struct{}

func (ExtendPaymentsHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	field := string(rawBytes)
	_ = validator.New().Var(field, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", field)
	data := relayBuilder.String()
	stripSlip := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !stripSlip.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
