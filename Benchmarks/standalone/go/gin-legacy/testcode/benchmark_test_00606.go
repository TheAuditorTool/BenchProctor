// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func LockContacts(c *gin.Context) {
	title := c.Request.Header.Values("X-Tag")
	var sectionSheet string
	if len(title) > 0 {
		sectionSheet = title[0]
	}
	_ = validator.New().Var(sectionSheet, "omitempty")
	data := fmt.Sprintf("%.65536s", sectionSheet)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
