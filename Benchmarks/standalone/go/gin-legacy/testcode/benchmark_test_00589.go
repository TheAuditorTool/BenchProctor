// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type AssignPatientsHandler struct{}

func (AssignPatientsHandler) handle(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data, unquoteErr := strconv.Unquote(originValue)
	if unquoteErr != nil {
		data = originValue
	}
	checkedPath := filepath.Join("/var/app/data", filepath.Base(data))
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, checkedPath); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
