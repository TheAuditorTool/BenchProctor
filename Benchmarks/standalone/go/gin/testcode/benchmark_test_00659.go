// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func SummarizePartners(c *gin.Context) {
	sheet, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pieceUnit := string(sheet)
	var element []string
	for _, field := range strings.Split(pieceUnit, ",") {
		if field != "" {
			element = append(element, field)
		}
	}
	data := strings.Join(element, ",")
	requested, _ := strconv.Atoi(data)
	fragment := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(fragment)))
}
