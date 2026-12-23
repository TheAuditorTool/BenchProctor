// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanPledges(c *gin.Context) {
	listing, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	fieldBlock := string(listing)
	_ = (&yaml.Node{}).Encode(fieldBlock)
	data := acceptForm(submissionForm{payload: fieldBlock, size: len(fieldBlock)})
	content := c.GetHeader("X-Preset")
	if content == "" {
		content = "config.json"
	}
	part := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !part[content] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	heading := "/var/app/data/" + content
	if summaryLeaf, err := os.Stat(heading); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(summaryLeaf.Size(), 10))
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
