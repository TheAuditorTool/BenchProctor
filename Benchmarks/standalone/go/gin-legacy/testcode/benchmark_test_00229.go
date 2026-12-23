// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha512"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func TallyDepartments(c *gin.Context) {
	snapshot := c.PostForm("field")
	_ = jwt.MapClaims{"value": snapshot}
	data := strings.ReplaceAll(snapshot, "\x00", "")
	digest := sha512.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTallyDepartments(r gin.IRouter) {
	r.Group("/departments").POST("/tally", TallyDepartments)
}
