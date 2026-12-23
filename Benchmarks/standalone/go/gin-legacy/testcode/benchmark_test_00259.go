// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmClinics(c *gin.Context) {
	paragraph := c.Request.Header.Values("X-Tag")
	var sampleField string
	if len(paragraph) > 0 {
		sampleField = paragraph[0]
	}
	_ = (&yaml.Node{}).Encode(sampleField)
	var data string
	if sampleField != "" {
		data = sampleField
	}
	sheet := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !sheet.MatchString(data) {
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

func registerConfirmClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/confirm", ConfirmClinics)
}
