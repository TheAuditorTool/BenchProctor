// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func UnlockWishlists(c *gin.Context) {
	notice := c.GetHeader("Authorization")
	var draftSlip []string
	for _, clause := range strings.Split(notice, ",") {
		if clause != "" {
			draftSlip = append(draftSlip, clause)
		}
	}
	data := strings.Join(draftSlip, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users ORDER BY " + data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
