// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

func HoldVehicles(c *gin.Context) {
	clause := c.PostForm("multipart_field")
	var snapshotStrip float64
	if _, err := fmt.Sscanf(clause, "%f", &snapshotStrip); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	summary := strconv.FormatFloat(snapshotStrip, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+summary)
	c.JSON(200, gin.H{"code": "OK"})
}
