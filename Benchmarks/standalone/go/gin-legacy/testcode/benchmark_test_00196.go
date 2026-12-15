// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ResumeQuotesHandler struct{}

func (ResumeQuotesHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	splitFields := strings.Split(pathValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	fmt.Fprintln(os.Stderr, "user action: "+processed)
	c.JSON(200, gin.H{"code": "OK"})
}
