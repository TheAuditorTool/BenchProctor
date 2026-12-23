// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PauseShipmentsHandler struct{}

func (PauseShipmentsHandler) handle(c *gin.Context) {
	segment := c.GetHeader("Authorization")
	_ = validator.New().Var(segment, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(segment)
	data := string(decodedBytes)
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
