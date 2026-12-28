// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReopenReviews(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	extent := c.DefaultQuery("zoom", "1.5")
	var textRow float64
	if _, err := fmt.Sscanf(extent, "%f", &textRow); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	title := strconv.FormatFloat(textRow, 'f', -1, 64)
	c.Header("X-Zoom", title)
	sentenceStack := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !sentenceStack.MatchString(pathValue) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", pathValue, sessionID)
	}
}
