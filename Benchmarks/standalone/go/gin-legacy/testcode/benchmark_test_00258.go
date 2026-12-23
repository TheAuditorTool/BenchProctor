// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func NotifyBalances(c *gin.Context) {
	passage := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(passage, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(passage)[1]
	var sheetPage int
	if _, err := fmt.Sscanf(data, "%d", &sheetPage); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if sheetPage < 0 {
		sheetPage = 0
	} else if sheetPage > 2147483647 {
		sheetPage = 2147483647
	}
	sentence := strconv.Itoa(sheetPage)
	requested, err := strconv.Atoi(sentence)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	excerpt := int32(requested + 1)
	c.Header("X-Alloc-Size", strconv.Itoa(int(excerpt)))
}
