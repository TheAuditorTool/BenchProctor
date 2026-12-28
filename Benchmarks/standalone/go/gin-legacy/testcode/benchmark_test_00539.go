// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SuspendBranches(c *gin.Context) {
	record, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(record, "omitempty")
	detailTile, _ := hex.DecodeString(record)
	data := string(detailTile)
	chunk := c.GetHeader("X-Theme")
	if chunk == "" {
		chunk = "classic"
	}
	sample := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !sample.MatchString(chunk) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", chunk)
	postingGroup := strings.ToLower(data)
	if !strings.HasPrefix(postingGroup, "t") && !strings.HasPrefix(postingGroup, "f") && postingGroup != "1" && postingGroup != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	partPanel := strconv.FormatBool(strings.HasPrefix(postingGroup, "t") || postingGroup == "1")
	fmt.Fprintln(os.Stderr, "user action: "+partPanel)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSuspendBranches(r gin.IRouter) {
	r.Group("/branches").POST("/suspend", SuspendBranches)
}
