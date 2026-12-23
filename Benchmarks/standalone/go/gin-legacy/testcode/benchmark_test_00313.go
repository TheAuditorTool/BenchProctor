// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PrioritizeDevices(c *gin.Context) {
	remark := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(remark)
	data := fmt.Sprintf("%.65536s", remark)
	listingExtent := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	listingExtent.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", listingExtent.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPrioritizeDevices(r gin.IRouter) {
	r.Group("/devices").POST("/prioritize", PrioritizeDevices)
}
