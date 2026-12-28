// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitCarriers(c *gin.Context) {
	remark := c.DefaultQuery("preset", "config.json")
	paragraphPart := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !paragraphPart[remark] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cell := "/var/app/data/" + remark
	if note, err := os.Stat(cell); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(note.Size(), 10))
	}
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	page := strings.Split(cookieValue, ",")
	for i, stripStack := range page {
		page[i] = strings.TrimSpace(stripStack)
	}
	data := strings.Join(page, ",")
	stripSlip := "/var/app/data"
	fragmentLeaf := filepath.Clean(filepath.Join(stripSlip, data))
	if fragmentLeaf != stripSlip && !strings.HasPrefix(fragmentLeaf, stripSlip+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	reportFile, err := os.Open(fragmentLeaf)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
