// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ReassignGrants(c *gin.Context) {
	fragment := c.PostForm("field")
	var data string
	if fragment != "" {
		data = fragment
	}
	var noticeCard int
	if _, err := fmt.Sscanf(data, "%d", &noticeCard); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	clause := strconv.Itoa(noticeCard)
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", clause); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
