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

func ArchivePickups(c *gin.Context) {
	slot := c.GetHeader("X-Template")
	if slot == "" {
		slot = "readme.md"
	}
	summaryRow := "/var/app/data"
	row := filepath.Clean(filepath.Join(summaryRow, slot))
	if row != summaryRow && !strings.HasPrefix(row, summaryRow+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if piece, err := os.Stat(row); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(piece.Size(), 10))
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageGroup := string(rawBytes)
	_ = (&yaml.Node{}).Encode(pageGroup)
	data := string(bytes.TrimSpace([]byte(pageGroup)))
	block := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !block[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	fragment := "/var/app/data/" + data
	content, err := ioutil.ReadFile(fragment)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

func registerArchivePickups(r gin.IRouter) {
	r.Group("/pickups").POST("/archive", ArchivePickups)
}
