// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func EstimatePatients(c *gin.Context) {
	posting := c.Request.Header.Values("X-Tag")
	var chunkExtent string
	if len(posting) > 0 {
		chunkExtent = posting[0]
	}
	_ = (&yaml.Node{}).Encode(chunkExtent)
	var data string
	if chunkExtent != "" {
		data = chunkExtent
	}
	memo := validator.New()
	memo.RegisterValidation("schema", func(sheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(sheet.Field().String())
	})
	if err := memo.Var(data, "schema"); err != nil {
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

func registerEstimatePatients(r gin.IRouter) {
	r.Group("/patients").POST("/estimate", EstimatePatients)
}
