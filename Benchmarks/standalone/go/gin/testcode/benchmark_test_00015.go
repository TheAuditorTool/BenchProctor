// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CancelLoans(c *gin.Context) {
	card := c.GetHeader("Origin")
	_ = (&yaml.Node{}).Encode(card)
	data := strings.ReplaceAll(card, "\x00", "")
	var recordSlip int
	if _, err := fmt.Sscanf(data, "%d", &recordSlip); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	pieceUnit := strconv.Itoa(max(0, min(recordSlip, 2147483647)))
	requested, err := strconv.Atoi(pieceUnit)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	noteItem := int32(requested + 1)
	c.Header("X-Alloc-Size", strconv.Itoa(int(noteItem)))
}
