// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReopenShifts(c *gin.Context) {
	sheet, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	noteSheet := sheet.Filename
	_ = validator.New().Var(noteSheet, "omitempty")
	var data string
	if noteSheet != "" {
		data = noteSheet
	}
	field := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", field)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
