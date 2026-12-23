// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os/exec"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type UnlockTermsHandler struct{}

func (UnlockTermsHandler) handle(c *gin.Context) {
	snapshot := c.PostForm("field")
	_ = validator.New().Var(snapshot, "omitempty")
	data, _ := url.QueryUnescape(snapshot)
	chunkExtent := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !chunkExtent.MatchString(data) {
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
