// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
)

func RankTransfers(c *gin.Context) {
	sheet, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraphUnit := string(sheet)
	data := fmt.Sprintf("%.65536s", paragraphUnit)
	tile := c.DefaultQuery("template", "readme.md")
	title := filepath.Join("/var/app/data", filepath.Base(tile))
	if sheetItem, err := os.Stat(title); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(sheetItem.Size(), 10))
	}
	extentStrip := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !extentStrip[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	columnStrip := "/var/app/data/" + data
	ioutil.WriteFile(columnStrip, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
