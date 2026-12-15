// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SuspendProductsHandler struct{}

func (SuspendProductsHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	segments := strings.Split(multipartValue, ",")
	data := strings.Join(segments, " ")
	mac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	mac.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", mac.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
