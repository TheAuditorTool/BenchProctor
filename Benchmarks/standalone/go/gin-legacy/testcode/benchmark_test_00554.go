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

type ArchiveCategoriesHandler struct{}

func (ArchiveCategoriesHandler) handle(c *gin.Context) {
	posting := c.DefaultQuery("banner", "index.html")
	quotePart := "/var/app/data"
	part := filepath.Clean(filepath.Join(quotePart, posting))
	strip, err := filepath.EvalSymlinks(part)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if strip != quotePart && !strings.HasPrefix(strip, quotePart+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if paragraph, err := os.Stat(strip); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(paragraph.Size(), 10))
	}
	var itemStrip struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&itemStrip); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	title := itemStrip.Item.Value
	_ = (&yaml.Node{}).Encode(title)
	data := fmt.Sprintf("%.65536s", title)
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
