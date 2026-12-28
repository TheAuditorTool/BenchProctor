// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizeLocations(c *gin.Context) {
	itemStack := c.GetHeader("Referer")
	_ = validator.New().Var(itemStack, "omitempty")
	var sheetField strings.Builder
	fmt.Fprintf(&sheetField, "%s", itemStack)
	data := sheetField.String()
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}

func registerPrioritizeLocations(r gin.IRouter) {
	r.Group("/locations").POST("/prioritize", PrioritizeLocations)
}
