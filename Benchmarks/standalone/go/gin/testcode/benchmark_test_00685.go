// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchEnrollments(c *gin.Context) {
	card := c.GetHeader("Authorization")
	_ = validator.New().Var(card, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(card)
	data := string(decodedBytes)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}

func registerBatchEnrollments(r gin.IRouter) {
	r.Group("/enrollments").POST("/batch", BatchEnrollments)
}
