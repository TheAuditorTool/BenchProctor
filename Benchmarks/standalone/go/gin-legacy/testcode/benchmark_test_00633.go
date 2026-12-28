// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os/exec"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RestoreTerms(c *gin.Context) {
	userID := c.Query("id")
	_ = validator.New().Var(userID, "omitempty")
	var data string
	if userID != "" {
		data = userID
	}
	phrase := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(phrase) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", phrase)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
