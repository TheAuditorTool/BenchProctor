// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ExtendGuests(c *gin.Context) {
	piece := c.DefaultQuery("banner", "index.html")
	fieldPage := "/var/app/data"
	text := filepath.Clean(filepath.Join(fieldPage, piece))
	fragment, err := filepath.EvalSymlinks(text)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if fragment != fieldPage && !strings.HasPrefix(fragment, fieldPage+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if notice, err := os.Stat(fragment); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(notice.Size(), 10))
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowBatch := string(rawBytes)
	ioutil.WriteFile("/var/app/data/"+rowBatch, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerExtendGuests(r gin.IRouter) {
	r.Group("/guests").POST("/extend", ExtendGuests)
}
