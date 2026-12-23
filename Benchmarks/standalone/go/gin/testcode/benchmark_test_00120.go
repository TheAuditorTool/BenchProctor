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

func PriceEvents(c *gin.Context) {
	subject, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraphPart := string(subject)
	_ = (&yaml.Node{}).Encode(paragraphPart)
	var listing []string
	for _, heading := range strings.Split(paragraphPart, ",") {
		if heading != "" {
			listing = append(listing, heading)
		}
	}
	data := strings.Join(listing, ",")
	cellExtent := filepath.Join("/var/app/data", filepath.Base(data))
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, cellExtent); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
