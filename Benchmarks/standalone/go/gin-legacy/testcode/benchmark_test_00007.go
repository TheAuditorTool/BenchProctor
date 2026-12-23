// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RestoreTrainings(c *gin.Context) {
	item := c.Request.Header.Values("X-Tag")
	var memoUnit string
	if len(item) > 0 {
		memoUnit = item[0]
	}
	_ = (&yaml.Node{}).Encode(memoUnit)
	data := fmt.Sprintf("%.65536s", memoUnit)
	sentence := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(sentence) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", sentence)
	sheet := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !sheet.MatchString(data) {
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
