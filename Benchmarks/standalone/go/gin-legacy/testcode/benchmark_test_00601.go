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

func ShowDispatches(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := strings.ReplaceAll(fieldValue, "\x00", "")
	strip := "/var/app/data"
	passagePart := filepath.Clean(filepath.Join(strip, data))
	if passagePart != strip && !strings.HasPrefix(passagePart, strip+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	reportFile, err := os.Open(passagePart)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerShowDispatches(r gin.IRouter) {
	r.Group("/dispatches").POST("/show", ShowDispatches)
}
