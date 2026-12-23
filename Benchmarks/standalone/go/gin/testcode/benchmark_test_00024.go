// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func LockFleets(c *gin.Context) {
	listing, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	entrySheet := string(listing)
	_ = (&yaml.Node{}).Encode(entrySheet)
	data := acceptForm(submissionForm{payload: entrySheet, size: len(entrySheet)})
	column := c.GetHeader("X-Preset")
	if column == "" {
		column = "config.json"
	}
	subject := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !subject[column] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	passage := "/var/app/data/" + column
	if listingPart, err := os.Stat(passage); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(listingPart.Size(), 10))
	}
	heading := "/var/app/data"
	content := filepath.Clean(filepath.Join(heading, data))
	part, err := filepath.EvalSymlinks(content)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if part != heading && !strings.HasPrefix(part, heading+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	reportFile, err := os.Open(part)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
