// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SubmitPickups(c *gin.Context) {
	topic := c.GetHeader("Authorization")
	_ = validator.New().Var(topic, "omitempty")
	reshapeBlock := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(reshapeBlock, topic)
	listingBlock := c.GetHeader("X-Region")
	if listingBlock == "" {
		listingBlock = "emea"
	}
	card := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !card.MatchString(listingBlock) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", listingBlock)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}

func registerSubmitPickups(r gin.IRouter) {
	r.Group("/pickups").POST("/submit", SubmitPickups)
}
