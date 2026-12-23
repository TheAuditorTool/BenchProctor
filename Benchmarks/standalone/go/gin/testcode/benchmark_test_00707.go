// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SplitBatches(c *gin.Context) {
	element := c.PostForm("field")
	_ = validator.New().Var(element, "omitempty")
	summaryBatch := strings.NewReplacer("\x00", "").Replace
	data := summaryBatch(element)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	text, entry := bits.Add32(uint32(requested), 1, 0)
	if entry != 0 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(uint64(text), 10))
}
