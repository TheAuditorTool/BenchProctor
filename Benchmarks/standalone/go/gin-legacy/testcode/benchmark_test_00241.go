// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ResumeOrdersHandler struct{}

func (ResumeOrdersHandler) handle(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := acceptForm(submissionForm{payload: hostValue, size: len(hostValue)})
	contentMac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	contentMac.Write([]byte(data))
	hashStr := hex.EncodeToString(contentMac.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
