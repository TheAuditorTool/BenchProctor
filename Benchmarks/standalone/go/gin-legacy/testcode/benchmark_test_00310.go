// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ExtendWarehousesHandler struct{}

func (ExtendWarehousesHandler) handle(c *gin.Context) {
	posting := c.Param("id")
	_ = jwt.MapClaims{"value": posting}
	data := acceptForm(submissionForm{payload: posting, size: len(posting)})
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
