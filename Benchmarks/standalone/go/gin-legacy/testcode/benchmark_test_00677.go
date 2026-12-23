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

func PinRatings(c *gin.Context) {
	row := c.DefaultQuery("banner", "index.html")
	listingLeaf := "/var/app/data"
	notice := filepath.Clean(filepath.Join(listingLeaf, row))
	piece, err := filepath.EvalSymlinks(notice)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if piece != listingLeaf && !strings.HasPrefix(piece, listingLeaf+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if slot, err := os.Stat(piece); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(slot.Size(), 10))
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	partPanel := string(rawBytes)
	fragment := "/var/app/data"
	block := filepath.Clean(filepath.Join(fragment, partPanel))
	if block != fragment && !strings.HasPrefix(block, fragment+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	ioutil.WriteFile(block, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPinRatings(r gin.IRouter) {
	r.Group("/ratings").POST("/pin", PinRatings)
}
