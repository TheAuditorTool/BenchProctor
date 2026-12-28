// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeMilestones(c *gin.Context) {
	posting := c.DefaultQuery("banner", "index.html")
	recordBlock := "/var/app/data"
	tile := filepath.Clean(filepath.Join(recordBlock, posting))
	part, err := filepath.EvalSymlinks(tile)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if part != recordBlock && !strings.HasPrefix(part, recordBlock+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if strip, err := os.Stat(part); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(strip.Size(), 10))
	}
	var sentenceSlip struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&sentenceSlip); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraph := sentenceSlip.Item.Value
	_ = (&yaml.Node{}).Encode(paragraph)
	data := fmt.Sprintf("%.65536s", paragraph)
	rowLeaf := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(rowLeaf)
	c.JSON(200, gin.H{"code": "OK"})
}
