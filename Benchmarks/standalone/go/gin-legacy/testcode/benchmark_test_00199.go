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

func ResumeBids(c *gin.Context) {
	paragraph, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	detailSlip := string(paragraph)
	data := fmt.Sprintf("%.65536s", detailSlip)
	posting := c.DefaultQuery("template", "readme.md")
	title := filepath.Join("/var/app/data", filepath.Base(posting))
	if sheet, err := os.Stat(title); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(sheet.Size(), 10))
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
