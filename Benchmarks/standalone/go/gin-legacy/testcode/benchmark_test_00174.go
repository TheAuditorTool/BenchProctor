// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldShifts(c *gin.Context) {
	chunk := c.Param("id")
	var slotSheet strings.Builder
	fmt.Fprintf(&slotSheet, "%s", chunk)
	data := slotSheet.String()
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
