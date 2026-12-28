// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ResumeEventsHandler struct{}

func (ResumeEventsHandler) handle(c *gin.Context) {
	detailRow := c.PostForm("field")
	_ = validator.New().Var(detailRow, "omitempty")
	summaryLeaf := filepath.Join("/var/app/data", filepath.Base(detailRow))
	content, err := os.ReadFile(summaryLeaf)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
