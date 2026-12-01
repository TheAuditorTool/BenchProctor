// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00277(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	var data string
	for _, token := range strings.Split(uaValue, ",") {
		data = token
	}
	checkedPath := filepath.Join("/var/app/data", filepath.Base(data))
	content, err := ioutil.ReadFile(checkedPath)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
