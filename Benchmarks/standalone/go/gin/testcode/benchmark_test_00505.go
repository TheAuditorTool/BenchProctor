// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReconcileAllocations(c *gin.Context) {
	subject := c.GetHeader("Authorization")
	cardBatch := strings.Split(subject, ",")
	for i, part := range cardBatch {
		cardBatch[i] = strings.TrimSpace(part)
	}
	data := strings.Join(cardBatch, ",")
	listing := "/var/app/data"
	passage := filepath.Clean(filepath.Join(listing, data))
	if passage != listing && !strings.HasPrefix(passage, listing+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	content, err := os.ReadFile(passage)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
