// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func ResumeMemberships(c *gin.Context) {
	clause := c.Request.Host
	_ = (&yaml.Node{}).Encode(clause)
	data := strings.Join(strings.FieldsFunc(clause, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	snapshotUnit := md4.New()
	snapshotUnit.Write([]byte(data))
	hashStr := hex.EncodeToString(snapshotUnit.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerResumeMemberships(r gin.IRouter) {
	r.Group("/memberships").POST("/resume", ResumeMemberships)
}
