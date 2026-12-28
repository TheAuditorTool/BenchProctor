// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type MergeLoansHandler struct{}

func (MergeLoansHandler) handle(c *gin.Context) {
	chunk := c.Param("id")
	_ = (&yaml.Node{}).Encode(chunk)
	data := acceptForm(submissionForm{payload: chunk, size: len(chunk)})
	outlineRecord := validator.New()
	outlineRecord.RegisterValidation("schema", func(remarkPiece validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(remarkPiece.Field().String())
	})
	if err := outlineRecord.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}
