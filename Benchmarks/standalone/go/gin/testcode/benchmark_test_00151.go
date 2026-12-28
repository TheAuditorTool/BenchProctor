// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignDeliveries(c *gin.Context) {
	note := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(note)
	data := fmt.Sprintf("%.65536s", note)
	summaryBlock := "/var/app/data"
	draft := filepath.Clean(filepath.Join(summaryBlock, data))
	quoteRow, err := filepath.EvalSymlinks(draft)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if quoteRow != summaryBlock && !strings.HasPrefix(quoteRow, summaryBlock+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	reportFile, err := os.Open(quoteRow)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
