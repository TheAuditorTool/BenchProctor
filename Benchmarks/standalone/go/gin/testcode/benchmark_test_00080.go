// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchRatings(c *gin.Context) {
	remark := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(remark)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(remark)[1]
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
