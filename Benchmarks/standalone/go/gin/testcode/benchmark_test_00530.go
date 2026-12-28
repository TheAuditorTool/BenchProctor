// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackBalances(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var fields []string
	for _, field := range strings.Split(multipartValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var clauseBlock float64
	if _, err := fmt.Sscanf(data, "%f", &clauseBlock); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	sentencePage := strconv.FormatFloat(clauseBlock, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+sentencePage)
	c.JSON(200, gin.H{"code": "OK"})
}
