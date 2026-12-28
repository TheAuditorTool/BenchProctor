// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ApproveAppointments(c *gin.Context) {
	sample, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(sample, "omitempty")
	titleTile, _ := hex.DecodeString(sample)
	data := string(titleTile)
	chunk := c.GetHeader("X-Theme")
	if chunk == "" {
		chunk = "classic"
	}
	title := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !title.MatchString(chunk) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", chunk)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
