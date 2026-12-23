// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TransferPortfolios(c *gin.Context) {
	noteExtent, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	subject := string(noteExtent)
	_ = (&yaml.Node{}).Encode(subject)
	var listing []string
	for _, content := range strings.Split(subject, ",") {
		if content != "" {
			listing = append(listing, content)
		}
	}
	data := strings.Join(listing, ",")
	excerptPanel := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + excerptPanel); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
