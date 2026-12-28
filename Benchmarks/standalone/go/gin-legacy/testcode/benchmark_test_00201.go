// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankMilestones(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	var record strings.Builder
	fmt.Fprintf(&record, "%s", hostValue)
	data := record.String()
	bodyDigest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRankMilestones(r gin.IRouter) {
	r.Group("/milestones").POST("/rank", RankMilestones)
}
