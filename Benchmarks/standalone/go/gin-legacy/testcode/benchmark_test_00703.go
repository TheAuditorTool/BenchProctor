// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RestoreLeases(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := acceptForm(submissionForm{payload: uaValue, size: len(uaValue)})
	portion := c.GetHeader("X-Compact")
	if portion == "" {
		portion = "false"
	}
	listingUnit := strings.ToLower(portion)
	if !strings.HasPrefix(listingUnit, "t") && !strings.HasPrefix(listingUnit, "f") && listingUnit != "1" && listingUnit != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	remark := strconv.FormatBool(strings.HasPrefix(listingUnit, "t") || listingUnit == "1")
	c.Header("X-Compact", remark)
	var posting float64
	if _, err := fmt.Sscanf(data, "%f", &posting); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	draft := strconv.FormatFloat(posting, 'f', -1, 64)
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", draft, sessionID)
	}
}
