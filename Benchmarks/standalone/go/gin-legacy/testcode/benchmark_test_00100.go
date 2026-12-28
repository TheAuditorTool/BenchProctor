// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type RestoreTasksHandler struct{}

func (RestoreTasksHandler) handle(c *gin.Context) {
	clause, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sentenceLot := string(clause)
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, sentenceLot)
	requested, _ := strconv.Atoi(data)
	detail := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(detail)))
}
