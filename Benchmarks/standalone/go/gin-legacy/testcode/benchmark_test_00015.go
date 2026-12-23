// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func DuplicateTenants(c *gin.Context) {
	fragment := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?order=" + url.QueryEscape(fragment) + ">; rel=\"self\"")
	phraseLot := c.GetHeader("Authorization")
	slot, _ := hex.DecodeString(phraseLot)
	data := string(slot)
	notice := "/var/app/data"
	block := filepath.Clean(filepath.Join(notice, data))
	if block != notice && !strings.HasPrefix(block, notice+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	os.Remove(block)
	c.JSON(200, gin.H{"code": "OK"})
}
