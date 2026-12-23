// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignMenus(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	notice := string(rawBytes)
	_ = (&yaml.Node{}).Encode(notice)
	var data string
	if notice != "" {
		data = notice
	}
	sectionSheet := "/var/app/data"
	piece := filepath.Clean(filepath.Join(sectionSheet, data))
	block, err := filepath.EvalSymlinks(piece)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if block != sectionSheet && !strings.HasPrefix(block, sectionSheet+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, block); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReassignMenus(r gin.IRouter) {
	r.Group("/menus").POST("/reassign", ReassignMenus)
}
