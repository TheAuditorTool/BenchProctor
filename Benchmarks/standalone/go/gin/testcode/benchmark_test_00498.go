// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldTickets(c *gin.Context) {
	passagePiece := c.GetHeader("Authorization")
	segments := strings.Split(passagePiece, ",")
	data := strings.Join(segments, " ")
	elementLine := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !elementLine.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
