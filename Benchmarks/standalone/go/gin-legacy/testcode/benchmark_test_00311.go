// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleTrainings(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := strings.ReplaceAll(fieldValue, "\x00", "")
	subjectBatch := "/var/app/data"
	topicSheet := filepath.Clean(filepath.Join(subjectBatch, data))
	paragraphStrip, err := filepath.EvalSymlinks(topicSheet)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if paragraphStrip != subjectBatch && !strings.HasPrefix(paragraphStrip, subjectBatch+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, paragraphStrip); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSettleTrainings(r gin.IRouter) {
	r.Group("/trainings").POST("/settle", SettleTrainings)
}
