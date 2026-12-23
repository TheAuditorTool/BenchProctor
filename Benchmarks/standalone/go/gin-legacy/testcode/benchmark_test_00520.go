// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PinVenues(c *gin.Context) {
	fragment := c.GetHeader("X-Template")
	if fragment == "" {
		fragment = "readme.md"
	}
	pageLine := "/var/app/data"
	notice := filepath.Clean(filepath.Join(pageLine, fragment))
	if notice != pageLine && !strings.HasPrefix(notice, pageLine+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if piece, err := os.Stat(notice); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(piece.Size(), 10))
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	row := string(rawBytes)
	_ = (&yaml.Node{}).Encode(row)
	data := string(bytes.TrimSpace([]byte(row)))
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
